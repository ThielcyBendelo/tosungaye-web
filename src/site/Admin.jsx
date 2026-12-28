// Espace réservé à l'équipe. La base de données vérifie le rôle à chaque action.
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FileText, Flag, HandCoins, History, LayoutDashboard, Mail, Newspaper, Settings, Users } from "lucide-react";
import { supabase } from "../lib/supabase";
import { day, explain, money, publicUrl, run, uploadFile, useQuery, useSession } from "./api";
import { Donations, Journal, Overview, Preferences, UsersPanel } from "./AdminPanels";
import { button, card, Empty, Field, ghost, input, Loaded, Page } from "./ui";

const act = async (query, done, reload) => {
  try {
    await run(query);
    toast.success(done);
    await reload?.();
  } catch (error) {
    toast.error(explain(error));
  }
};

const STATUS = { pending: "En attente", verified: "Vérifiée", rejected: "Refusée" };

function Causes() {
  const query = useQuery(() => supabase.rpc("admin_campaigns"));
  const [filter, setFilter] = useState("pending");

  const review = (id, decision) => {
    const reason = decision === "rejected" ? window.prompt("Motif du refus (visible par le demandeur) :") : null;
    if (decision === "rejected" && reason === null) return;
    act(() => supabase.rpc("admin_review", { campaign: id, decision, reason }), "Dossier mis à jour", query.reload);
  };
  const openProof = async (path) => {
    const tab = window.open("", "_blank");
    try {
      const data = await run(() => supabase.storage.from("proofs").createSignedUrl(path, 300));
      tab.opener = null;
      tab.location = data.signedUrl;
    } catch (error) {
      tab.close();
      toast.error(explain(error));
    }
  };

  return (
    <>
      <div className="mb-3 flex gap-2">
        {Object.entries(STATUS).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={`rounded-full px-3 py-1.5 text-sm ${filter === key ? "bg-neutral-900 text-surface" : "border border-neutral-200 bg-surface"}`}>{label}</button>
        ))}
      </div>
      <Loaded query={query}>
        {(rows) => {
          const list = rows.filter((c) => c.status === filter);
          if (!list.length) return <Empty>Aucun dossier dans cette liste.</Empty>;
          return (
            <div className="space-y-3">
              {list.map((c) => (
                <article key={c.id} className={`${card} p-4 space-y-2 text-sm`}>
                  <h2 className="font-bold text-base">{c.title}</h2>
                  <p className="text-neutral-500">{c.beneficiary_name} · {c.beneficiary_phone || "sans téléphone"} · {c.city} · {money(c.target_amount, c.currency)} · {day(c.created_at)}</p>
                  <p className="whitespace-pre-line">{c.story}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {c.proof_document_url ? <button type="button" className={ghost} onClick={() => openProof(c.proof_document_url)}>Voir le justificatif</button> : <span className="py-2.5 text-amber-700">Aucun justificatif joint</span>}
                    {c.status !== "verified" && <button type="button" className={button} onClick={() => review(c.id, "verified")}>Accepter</button>}
                    {c.status !== "rejected" && <button type="button" className={ghost} onClick={() => review(c.id, "rejected")}>Refuser</button>}
                  </div>
                </article>
              ))}
            </div>
          );
        }}
      </Loaded>
    </>
  );
}

function Messages() {
  const query = useQuery(() => supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(100));
  return (
    <Loaded query={query} empty="Aucun message.">
      {(rows) => (
        <div className="space-y-3">
          {rows.map((m) => (
            <article key={m.id} className={`${card} p-4 text-sm space-y-1 ${m.handled ? "opacity-60" : ""}`}>
              <h2 className="font-bold">{m.subject}</h2>
              <p className="text-neutral-500">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a> {m.phone} · {day(m.created_at)}</p>
              <p className="whitespace-pre-line">{m.message}</p>
              <button type="button" className={ghost} onClick={() => act(() => supabase.from("contact_messages").update({ handled: !m.handled }).eq("id", m.id), "Mis à jour", query.reload)}>{m.handled ? "Rouvrir" : "Marquer traité"}</button>
            </article>
          ))}
        </div>
      )}
    </Loaded>
  );
}

function Reports() {
  const query = useQuery(() => supabase.rpc("admin_reports"));
  return (
    <Loaded query={query} empty="Aucun signalement.">
      {(rows) => (
        <div className="space-y-3">
          {rows.map((r) => (
            <article key={r.id} className={`${card} p-4 text-sm space-y-2`}>
              <p className="text-neutral-500">Publication de @{r.author} · signalée le {day(r.created_at)}</p>
              <p>{r.caption || "(sans texte)"}</p>
              <button type="button" className={ghost} onClick={() => window.confirm("Supprimer définitivement cette publication ?") && act(() => supabase.rpc("admin_delete_post", { post: r.post_id }), "Publication supprimée", query.reload)}>Supprimer la publication</button>
            </article>
          ))}
        </div>
      )}
    </Loaded>
  );
}

function Publish({ uid }) {
  const query = useQuery(() => supabase.from("blog_posts").select("id,title,created_at").order("created_at", { ascending: false }));
  const [image, setImage] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { title, category, body } = Object.fromEntries(new FormData(form));
    try {
      const image_url = image ? publicUrl(await uploadFile("media", uid, image)) : null;
      await act(() => supabase.from("blog_posts").insert({ title, category, body, image_url }), "Actualité publiée", query.reload);
      form.reset();
      setImage(null);
    } catch (error) {
      toast.error(explain(error));
    }
  };
  return (
    <div className="space-y-4">
      <form onSubmit={submit} className={`${card} p-4 space-y-3`}>
        <Field label="Titre"><input name="title" className={input} required maxLength={150} /></Field>
        <Field label="Rubrique"><input name="category" className={input} maxLength={40} /></Field>
        <Field label="Texte"><textarea name="body" className={input} required rows={6} /></Field>
        <Field label="Image (facultative)"><input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0] || null)} /></Field>
        <button type="submit" className={button}>Publier</button>
      </form>
      <Loaded query={query}>
        {(rows) => rows.map((p) => (
          <div key={p.id} className={`${card} flex items-center gap-3 p-3 text-sm`}>
            <span className="flex-1">{p.title}</span>
            <button type="button" className="text-red-600" onClick={() => window.confirm("Supprimer cette actualité ?") && act(() => supabase.from("blog_posts").delete().eq("id", p.id), "Supprimée", query.reload)}>Supprimer</button>
          </div>
        ))}
      </Loaded>
    </div>
  );
}

// « adminOnly » : masqué aux vérificateurs (et refusé par la base).
const TABS = {
  overview: { label: "Vue d'ensemble", icon: LayoutDashboard, view: Overview },
  causes: { label: "Dossiers", icon: FileText, view: Causes },
  users: { label: "Comptes", icon: Users, view: UsersPanel, adminOnly: true },
  donations: { label: "Dons", icon: HandCoins, view: Donations, adminOnly: true },
  messages: { label: "Messages", icon: Mail, view: Messages },
  reports: { label: "Signalements", icon: Flag, view: Reports },
  news: { label: "Actualités", icon: Newspaper, view: Publish, adminOnly: true },
  journal: { label: "Journal", icon: History, view: Journal, adminOnly: true },
  settings: { label: "Réglages", icon: Settings, view: Preferences, adminOnly: true },
};
const ROLES = { admin: "Administrateur", verifier: "Vérificateur" };

function Panel({ uid }) {
  const role = useQuery(() => supabase.rpc("my_role"));
  const [tab, setTab] = useState("overview");
  return (
    <Page title="Administration">
      <Loaded query={role}>
        {(value) => {
          if (!ROLES[value]) return <Empty>Cet espace est réservé à l'équipe Tosunga Ye. <Link to="/" className="font-semibold text-emerald-700">Retour à l'accueil</Link></Empty>;
          const tabs = Object.entries(TABS).filter(([, t]) => value === "admin" || !t.adminOnly);
          const Current = TABS[tab].view;
          return (
            <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-6">
              <aside className="mb-4">
                <p className="mb-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{ROLES[value]}</p>
                <nav aria-label="Administration" className="flex gap-1 overflow-x-auto pb-1 lg:flex-col">
                  {tabs.map(([key, t]) => {
                    const Icon = t.icon;
                    return (
                      <button key={key} type="button" aria-current={tab === key ? "page" : undefined} onClick={() => setTab(key)} className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${tab === key ? "bg-emerald-600 text-white" : "text-neutral-600 hover:bg-neutral-100"}`}>
                        <Icon size={17} /> {t.label}
                      </button>
                    );
                  })}
                </nav>
              </aside>
              <section key={tab} className="anim-page min-w-0"><Current uid={uid} go={setTab} /></section>
            </div>
          );
        }}
      </Loaded>
    </Page>
  );
}

export default function Admin() {
  const session = useSession();
  if (session === undefined) return <Page title="Administration"><p className="text-sm text-neutral-500">Chargement…</p></Page>;
  if (!session) return <Navigate to="/login" replace state={{ from: "/admin" }} />;
  return <Panel uid={session.user.id} />;
}
