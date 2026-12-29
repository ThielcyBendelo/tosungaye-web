import { useEffect, useMemo, useState } from "react";
import { ACCOUNTS, DEMO_POSTS, ME } from "./data";
import { supabase } from "../lib/supabase";
import useRemoteSocial from "./useRemoteSocial";

const KEY = "ty_social_v1";
const DAY = 24 * 60 * 60 * 1000;
const EMPTY = {
  liked: {}, reposted: {}, saved: {}, favorites: {}, follows: {}, hidden: {}, comments: {}, seenNotifs: false,
  myAccounts: [ME], activeId: ME.id, dismissed: {}, notes: {}, updates: {}, minutes: {},
};

// Les publications créées restent en mémoire jusqu'au rechargement de la page.
let sessionPosts = [];

const load = () => {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return EMPTY;
  }
};

export const today = () => new Date().toISOString().slice(0, 10);
export const isFresh = (item) => !!item && Date.now() - item.at < DAY;

function useLocalSocial() {
  const [state, setState] = useState(load);
  const [created, setCreated] = useState(sessionPosts);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* stockage plein ou bloqué : l'application continue sans sauvegarde */
    }
  }, [state]);

  // Temps passé : une minute comptée quand l'onglet est visible.
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setState((s) => ({ ...s, minutes: { ...s.minutes, [today()]: (s.minutes[today()] || 0) + 1 } }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const posts = useMemo(() => [...created, ...DEMO_POSTS], [created]);
  const me = state.myAccounts.find((a) => a.id === state.activeId) || state.myAccounts[0];
  const isMine = (id) => state.myAccounts.some((a) => a.id === id);
  const account = (id) => state.myAccounts.find((a) => a.id === id) || ACCOUNTS.find((a) => a.id === id);

  // Un compte privé n'est visible que par ses abonnés acceptés.
  const canSee = (id) => isMine(id) || !account(id)?.isPrivate || state.follows[id] === "following";

  const patch = (field, key, value) => setState((s) => ({ ...s, [field]: { ...s[field], [key]: value } }));
  const toggle = (field, id) =>
    setState((s) => ({ ...s, [field]: { ...s[field], [id]: !s[field][id] } }));

  const toggleFollow = (id) =>
    setState((s) => {
      const follows = { ...s.follows };
      if (follows[id]) delete follows[id];
      else follows[id] = account(id)?.isPrivate ? "requested" : "following";
      return { ...s, follows };
    });

  const addComment = (postId, text) =>
    setState((s) => ({
      ...s,
      comments: { ...s.comments, [postId]: [...(s.comments[postId] || []), { id: Date.now(), author: me.handle, text }] },
    }));

  const publish = (post) => {
    sessionPosts = [post, ...sessionPosts];
    setCreated(sessionPosts);
    return true;
  };

  const updateMe = (changes) =>
    setState((s) => ({ ...s, myAccounts: s.myAccounts.map((a) => (a.id === me.id ? { ...a, ...changes } : a)) }));
  const switchAccount = (activeId) => setState((s) => ({ ...s, activeId }));
  const addAccount = (data) => {
    const id = `compte-${Date.now()}`;
    setState((s) => ({ ...s, activeId: id, myAccounts: [...s.myAccounts, { ...data, id, isPrivate: false }] }));
  };
  const addUpdate = (text) => patch("updates", me.id, [{ text, at: Date.now() }, ...(state.updates[me.id] || [])]);

  const markNotifsSeen = () => setState((s) => ({ ...s, seenNotifs: true }));

  const followCounts = (id) =>
    isMine(id)
      ? { followers: 0, following: Object.values(state.follows).filter((s) => s === "following").length }
      : { followers: state.follows[id] === "following" ? 1 : 0, following: 0 };

  return {
    others: ACCOUNTS, signedIn: true, followCounts,
    isStaff: false, stories: null, isFriend: (id) => state.follows[id] === "following", views: {}, friendLikes: {}, addView: () => {},
    ...state, posts, me, isMine, account, canSee, patch, toggle, toggleFollow, addComment,
    publish, updateMe, switchAccount, addAccount, addUpdate, markNotifsSeen,
  };
}

function useConnectedSocial() {
  // Les préférences purement locales (temps passé, suggestions masquées) restent dans le navigateur.
  return useRemoteSocial(useLocalSocial());
}

// Choisi une fois au chargement : les règles des hooks sont respectées.
export default supabase ? useConnectedSocial : useLocalSocial;
