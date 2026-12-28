// Même interface que useSocial (démonstration), avec les données de Supabase.
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, uploadFile } from "../site/api";
import { describeAccount, signOut } from "../lib/accounts";

const GUEST = { id: "invite", name: "Visiteur", handle: "visiteur", city: "", type: "user" };
const USER_COLS = "id,handle,display_name,bio,city,avatar_url,account_type,is_private,category,website_url,facebook_url";
const POST_COLS =
  "id,author_id,caption,media_type,media_url,campaign:campaigns(id,title,category,city,current_amount,target_amount,currency,status),comments(id,body,created_at,user:users(handle))";
const BUCKET = "media";

const toAccount = (u) => ({
  id: u.id, handle: u.handle, name: u.display_name, bio: u.bio, city: u.city || "", avatar: u.avatar_url,
  type: u.account_type, isPrivate: u.is_private, category: u.category, website: u.website_url, facebook: u.facebook_url,
});

const flags = (rows, key) => Object.fromEntries(rows.map((r) => [r[key], true]));

// Lève l'erreur Supabase au lieu de la laisser passer en silence.
const run = async (query) => {
  const { data, error } = await query;
  if (error) throw error;
  return data;
};

const upload = async (uid, file) => {
  const path = `${uid}/${Date.now()}-${(file.name || "photo.jpg").replace(/[^\w.-]+/g, "_")}`;
  await run(supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type }));
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
};

// Fonctions ajoutées par 005_social.sql : tant qu'il n'est pas exécuté, elles sont ignorées.
const optional = async (query) => (await query).data || [];

const fetchAll = async (uid) => {
  const [rows, users, counts, followCounts] = await Promise.all([
    run(supabase.from("posts").select(POST_COLS).order("created_at", { ascending: false }).limit(50)),
    run(supabase.from("users").select(USER_COLS).limit(500)),
    run(supabase.rpc("post_counts")),
    run(supabase.rpc("follow_counts")),
  ]);
  const own = uid
    ? await Promise.all([
        run(supabase.from("post_reactions").select("post_id,kind").eq("user_id", uid)),
        run(supabase.from("follows").select("follower_id,followed_id,status")),
        run(supabase.from("favorites").select("favorite_id").eq("user_id", uid)),
        run(supabase.from("notes").select("author_id,body,created_at")),
        run(supabase.from("status_updates").select("author_id,body,created_at").order("created_at", { ascending: false }).limit(100)),
      ])
    : [[], [], [], [], []];
  const [views, friendLikes] = await Promise.all([
    optional(supabase.rpc("post_views")),
    uid ? optional(supabase.rpc("friend_likes")) : [],
  ]);
  return { rows, users, counts, followCounts, own, views, friendLikes };
};

export default function useRemoteSocial(local) {
  const navigate = useNavigate();
  const [uid, setUid] = useState(null);
  const [data, setData] = useState(null);
  const pending = useRef(new Set());

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUid(session?.user.id || null));
    return () => listener.subscription.unsubscribe();
  }, []);

  const reload = useCallback(async () => {
    try {
      setData(await fetchAll(uid));
    } catch (error) {
      toast.error(explain(error), { toastId: "chargement" });
      setData((previous) => previous || { rows: [], users: [], counts: [], followCounts: [], own: [[], [], [], [], []] });
    }
  }, [uid]);

  useEffect(() => {
    reload();
  }, [reload]);

  const { rows = [], users = [], counts = [], followCounts = [], views = [], friendLikes = [], own = [[], [], [], [], []] } = data || {};
  const [reactions, follows, favorites, notes, updates] = own;
  const accounts = users.map(toAccount);
  const account = (id) => accounts.find((a) => a.id === id);
  const me = account(uid) || GUEST;

  useEffect(() => {
    const profile = data?.users.find((u) => u.id === uid);
    if (profile) describeAccount(toAccount(profile));
  }, [data, uid]);
  const of = (kind) => flags(reactions.filter((r) => r.kind === kind), "post_id");
  const liked = of("like");
  const reposted = of("repost");
  const following = Object.fromEntries(follows.filter((f) => f.follower_id === uid).map((f) => [f.followed_id, f.status]));
  const requests = follows.filter((f) => f.followed_id === uid && f.status === "requested");

  const posts = rows
    // Une cause pas encore vérifiée n'est lisible que par son auteur.
    .filter((p) => p.campaign)
    .map((p) => {
      const count = counts.find((c) => c.post_id === p.id);
      const c = p.campaign;
      return {
        id: p.id,
        authorId: p.author_id,
        caption: p.caption || "",
        media: { type: p.media_type, url: p.media_url },
        // Les compteurs affichés ajoutent ma réaction : on la retire du total.
        likes: (count?.likes || 0) - (liked[p.id] ? 1 : 0),
        reposts: (count?.reposts || 0) - (reposted[p.id] ? 1 : 0),
        comments: [...p.comments]
          .sort((a, b) => a.created_at.localeCompare(b.created_at))
          .map((m) => ({ id: m.id, author: m.user?.handle || "compte", text: m.body })),
        campaign: {
          id: c.id, title: c.title, category: c.category, city: c.city, currency: c.currency,
          currentAmount: Number(c.current_amount), targetAmount: Number(c.target_amount), verified: c.status === "verified",
        },
      };
    });

  // Toute écriture demande un compte ; on recharge ensuite l'état réel.
  const write = async (action) => {
    if (!uid) {
      toast.info("Connectez-vous pour continuer");
      navigate("/login");
      return false;
    }
    try {
      await action();
      await reload();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  // Un double clic ne doit pas envoyer deux fois la même ligne (erreur 409).
  const toggleRow = async (table, match, exists) => {
    const key = table + JSON.stringify(match);
    if (pending.current.has(key)) return false;
    pending.current.add(key);
    const done = await write(() => run(exists ? supabase.from(table).delete().match(match) : supabase.from(table).upsert(match, { ignoreDuplicates: true })));
    pending.current.delete(key);
    return done;
  };

  const KINDS = { liked: "like", reposted: "repost", saved: "save", hidden: "hide" };
  const state = { liked, reposted, saved: of("save"), hidden: of("hide"), favorites: flags(favorites, "favorite_id") };

  return {
    ...state,
    remote: true,
    loading: !data,
    signedIn: !!uid,
    posts,
    me,
    myAccounts: [me],
    others: accounts.filter((a) => a.id !== uid),
    account,
    isMine: (id) => id === uid,
    // La base ne renvoie que les publications autorisées ; ceci règle le message « compte privé ».
    canSee: (id) => id === uid || !account(id)?.isPrivate || following[id] === "following",
    follows: following,
    requests,
    // Ami(e)s : abonnement accepté dans les deux sens.
    isFriend: (id) => following[id] === "following" && follows.some((f) => f.follower_id === id && f.followed_id === uid && f.status === "following"),
    views: Object.fromEntries(views.map((v) => [v.post_id, Number(v.views)])),
    friendLikes: friendLikes.reduce((all, l) => ({ ...all, [l.post_id]: [...(all[l.post_id] || []), l.handle] }), {}),
    addView: (postId) => optional(supabase.rpc("add_view", { post: postId })),
    comments: {},
    dismissed: local.dismissed,
    minutes: local.minutes,
    notes: Object.fromEntries(notes.map((n) => [n.author_id, { text: n.body, at: Date.parse(n.created_at) }])),
    updates: { [uid]: updates.filter((u) => u.author_id === uid).map((u) => ({ text: u.body, at: Date.parse(u.created_at) })) },
    seenNotifs: requests.length === 0,
    markNotifsSeen: () => {},
    followCounts: (id) => followCounts.find((c) => c.user_id === id) || { followers: 0, following: 0 },

    patch: (field, key, value) => {
      if (field !== "notes") return local.patch(field, key, value);
      return write(() =>
        run(value
          ? supabase.from("notes").upsert({ author_id: uid, body: value.text, created_at: new Date().toISOString() })
          : supabase.from("notes").delete().eq("author_id", uid))
      );
    },
    toggle: (field, id) =>
      field === "favorites"
        ? toggleRow("favorites", { user_id: uid, favorite_id: id }, state.favorites[id])
        : toggleRow("post_reactions", { user_id: uid, post_id: id, kind: KINDS[field] }, state[field][id]),
    toggleFollow: (id) =>
      write(() =>
        run(following[id]
          ? supabase.from("follows").delete().match({ follower_id: uid, followed_id: id })
          : supabase.from("follows").upsert({ follower_id: uid, followed_id: id, status: account(id)?.isPrivate ? "requested" : "following" }, { ignoreDuplicates: true }))
      ),
    answerRequest: (followerId, accept) =>
      write(() => {
        const match = { follower_id: followerId, followed_id: uid };
        return run(accept ? supabase.from("follows").update({ status: "following" }).match(match) : supabase.from("follows").delete().match(match));
      }),
    addComment: (postId, text) => write(() => run(supabase.from("comments").insert({ post_id: postId, user_id: uid, body: text }))),
    report: (postId) => write(() => run(supabase.from("reports").insert({ reporter_id: uid, post_id: postId }))),
    addUpdate: (text) => write(() => run(supabase.from("status_updates").insert({ author_id: uid, body: text }))),
    publish: ({ file, caption, media, campaign, proof }) =>
      write(async () => {
        const proofPath = proof ? await uploadFile("proofs", uid, proof) : null;
        const url = await upload(uid, file);
        const saved = await run(
          supabase.from("campaigns").insert({
            owner_id: uid, beneficiary_name: campaign.beneficiary || me.name, beneficiary_phone: campaign.phone || null, proof_document_url: proofPath, city: campaign.city, category: campaign.category,
            title: campaign.title, story: caption, target_amount: campaign.targetAmount, currency: campaign.currency,
          }).select("id").single()
        );
        await run(supabase.from("posts").insert({ author_id: uid, campaign_id: saved.id, caption, media_type: media.type, media_url: url }));
      }),
    updateMe: (changes) =>
      write(async () => {
        const map = { name: "display_name", handle: "handle", bio: "bio", city: "city", category: "category", website: "website_url", facebook: "facebook_url", isPrivate: "is_private" };
        const row = Object.fromEntries(Object.entries(map).filter(([k]) => k in changes).map(([k, col]) => [col, changes[k]]));
        if (changes.avatar?.startsWith("data:")) {
          const blob = await (await fetch(changes.avatar)).blob();
          row.avatar_url = await upload(uid, new File([blob], "avatar.jpg", { type: "image/jpeg" }));
        }
        await run(supabase.from("users").update(row).eq("id", uid));
      }),
    signOut,
  };
}
