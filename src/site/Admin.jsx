// Tableau de bord de l'équipe. La base de données vérifie le rôle à chaque action.
import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { BarChart3, Bell, Building2, UserCheck, Wallet, ExternalLink, FileText, Flag, HandCoins, History, Home, LayoutDashboard, LogOut, Mail, MoreHorizontal, Newspaper, PanelLeftClose, PanelLeftOpen, RefreshCw, Search, Settings, UserCircle, Users } from "lucide-react";
import { signOut } from "../lib/accounts";
import { supabase } from "../lib/supabase";
import Avatar from "../social/Avatar";
import Sheet from "../social/Sheet";
import { day, explain, money, publicUrl, run, uploadFile, useQuery, useSession } from "./api";
import Overview from "./AdminOverview";
import { Donations, Journal, Preferences, UsersPanel } from "./AdminPanels";
import AdminProfile from "./AdminProfile";
import { Analytics, Finance } from "./AdminFinance";
import { Agents, Organisations } from "./AdminOrgs";
import Brand from "./Brand";
import Loader from "./Loader";
import { ThemeButton } from "./theme";
import { button, card, Empty, Field, ghost, input, Loaded } from "./ui";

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
  const [search, setSearch] = useState("");

  const review = (id, decision) => {
    const reason = decision === "rejected" ? window.prompt("Motif du refus (visible par le demandeur) :") : null;
    if (decision === "rejected" && reason === null) return;
    act(() => supabase.rpc("admin_review", { campaign: id, decision, reason }), "Dossier mis à jour", query.reload);
  };
  const openProof = async (path) => {
    const tab = window.open("", "_blank");
    try {
      const data = await run(() => supabase.storage.from("proofs").createSignedUrl(path, 300));
      supabase.rpc("log_proof", { path }).then(() => {});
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
      <label className="relative mb-3 block">
        <Search size={16} className="absolute left-3.5 top-3 text-neutral-400" />
        <input type="search" className={`${input} pl-10`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Titre, bénéficiaire, ville" aria-label="Rechercher un dossier" />
      </label>
      <Loaded query={query}>
        {(rows) => {
          const q = search.trim().toLowerCase();
          const list = rows.filter((c) => c.status === filter && `${c.title} ${c.beneficiary_name} ${c.city}`.toLowerCase().includes(q));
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

function UserReports({ isAdmin }) {
  const query = useQuery(() => supabase.rpc("admin_user_reports"));
  const users = useQuery(() => supabase.rpc("admin_users"));
  const suspend = (r) => {
    const user = users.data?.find((u) => u.id === r.target_id);
    if (user && window.confirm(`Suspendre le compte de ${r.target} ?`)) act(() => supabase.rpc("admin_set_user", { target: user.id, new_role: user.role, new_kyc: user.kyc_status, active: false }), "Compte suspendu", query.reload);
  };
  // Rien tant que 011_organisations.sql n'est pas exécuté ou que la liste est vide.
  if (!query.data?.length) return null;
  return (
    <div className="mb-4 space-y-3">
      <h2 className="font-bold">Comptes signalés</h2>
      {query.data.map((r) => (
        <article key={r.id} className={`${card} p-4 text-sm space-y-2`}>
          <p className="text-neutral-500"><Link to={`/profil/${r.target_id}`} className="font-bold text-emerald-700">{r.target} (@{r.handle})</Link> · signalé par @{r.reporter} · {day(r.created_at)} · {r.count} signalement(s){r.active ? "" : " · suspendu"}</p>
          <p>{r.reason}</p>
          <div className="flex gap-2">
            {isAdmin && r.active && <button type="button" className={ghost} onClick={() => suspend(r)}>Suspendre</button>}
            <button type="button" className={ghost} onClick={() => act(() => supabase.rpc("admin_close_user_report", { report: r.id }), "Signalement classé", query.reload)}>Classer</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function Reports({ isAdmin }) {
  const query = useQuery(() => supabase.rpc("admin_reports"));
  return (
    <>
    <UserReports isAdmin={isAdmin} />
    <Loaded query={query} empty="Aucune publication signalée.">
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
    </>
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
  overview: { label: "Vue d'ensemble", short: "Accueil", group: "Pilotage", icon: LayoutDashboard, view: Overview },
  analytics: { label: "Statistiques", group: "Pilotage", icon: BarChart3, view: Analytics, adminOnly: true },
  causes: { label: "Dossiers", group: "Modération", icon: FileText, view: Causes, badge: "pending" },
  orgs: { label: "Organisations", group: "Modération", icon: Building2, view: Organisations, badge: "orgs" },
  reports: { label: "Signalements", group: "Modération", icon: Flag, view: Reports, badge: "reports" },
  messages: { label: "Messages", group: "Modération", icon: Mail, view: Messages, badge: "messages" },
  users: { label: "Comptes", group: "Gestion", icon: Users, view: UsersPanel, adminOnly: true },
  agents: { label: "Agents", group: "Gestion", icon: UserCheck, view: Agents, adminOnly: true },
  donations: { label: "Dons", group: "Gestion", icon: HandCoins, view: Donations, adminOnly: true },
  finance: { label: "Finance", group: "Gestion", icon: Wallet, view: Finance, adminOnly: true },
  news: { label: "Actualités", group: "Gestion", icon: Newspaper, view: Publish, adminOnly: true },
  journal: { label: "Journal", group: "Système", icon: History, view: Journal, adminOnly: true },
  settings: { label: "Réglages", group: "Système", icon: Settings, view: Preferences, adminOnly: true },
  profile: { label: "Mon profil", group: "Système", icon: UserCircle, view: AdminProfile },
};
const ROLES = { admin: "Administrateur", verifier: "Vérificateur" };
const COLLAPSED = "ty_menu_replie";

const Badge = ({ value, className = "" }) =>
  value > 0 ? <span className={`min-w-5 rounded-full bg-red-500 px-1.5 text-center text-[11px] font-bold leading-5 text-white ${className}`}>{value > 99 ? "99+" : value}</span> : null;

const load = async (uid) => {
  const [role, me, overview, extra] = await Promise.all([
    supabase.rpc("my_role"),
    supabase.from("users").select("id,handle,display_name,city,bio,avatar_url").eq("id", uid).maybeSingle(),
    supabase.rpc("admin_overview"),
    supabase.rpc("admin_counts"), // absent sans 011_organisations.sql
  ]);
  const error = role.error || me.error || overview.error;
  if (error) return { error };
  const counts = { ...overview.data };
  if (extra.data) {
    counts.orgs = extra.data.orgs;
    counts.reports += extra.data.user_reports;
  }
  return { data: { role: role.data, me: me.data, counts } };
};

function Dashboard({ role, me, counts, reload }) {
  const [params, setParams] = useSearchParams();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSED) === "1");
  const [menu, setMenu] = useState(null); // "profile" | "alerts" | "more"
  const [version, setVersion] = useState(0);
  const tabs = Object.entries(TABS).filter(([, t]) => role === "admin" || !t.adminOnly);
  const asked = params.get("tab");
  const tab = tabs.some(([key]) => key === asked) ? asked : "overview";
  const Current = TABS[tab].view;
  const account = { name: me.display_name, avatar: me.avatar_url };
  const alerts = [["causes", "dossier(s) à vérifier", counts.pending], ["orgs", "organisation(s) à vérifier", counts.orgs], ["messages", "message(s) à traiter", counts.messages], ["reports", "signalement(s)", counts.reports]].filter(([, , n]) => n > 0);
  const total = alerts.reduce((sum, [, , n]) => sum + n, 0);
  const go = (key) => {
    setMenu(null);
    setParams(key === "overview" ? {} : { tab: key });
    window.scrollTo(0, 0);
  };
  const refresh = () => {
    setVersion((v) => v + 1);
    reload();
  };
  const fold = () => {
    localStorage.setItem(COLLAPSED, collapsed ? "0" : "1");
    setCollapsed(!collapsed);
  };
  const item = "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold";
  const drop = "anim-page absolute right-0 top-12 z-50 w-64 rounded-2xl border border-neutral-200 bg-surface p-2 shadow-xl";
  const bottom = ["overview", "causes", "messages", role === "admin" ? "users" : "reports"];

  return (
    <div className="min-h-dvh bg-neutral-50 text-neutral-900">
      <aside className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-neutral-200 bg-surface transition-[width] lg:flex print:hidden ${collapsed ? "w-[72px]" : "w-64"}`}>
        <Link to="/" aria-label="Tosunga Ye, accueil" className={`flex h-16 shrink-0 items-center ${collapsed ? "justify-center" : "px-4"}`}><Brand compact={collapsed} /></Link>
        <nav aria-label="Administration" className="flex-1 overflow-y-auto px-3 pb-3">
          {tabs.map(([key, t], i) => {
            const Icon = t.icon;
            return (
              <div key={key}>
                {t.group !== tabs[i - 1]?.[1].group && (collapsed ? <hr className="my-2 border-neutral-200" /> : <p className="px-3 pb-1 pt-4 text-[11px] font-bold uppercase tracking-wide text-neutral-500">{t.group}</p>)}
                <button type="button" title={t.label} aria-label={t.label} aria-current={tab === key ? "page" : undefined} onClick={() => go(key)} className={`${item} relative ${collapsed ? "justify-center" : ""} ${tab === key ? "bg-emerald-600 text-white" : "text-neutral-600 hover:bg-neutral-100"}`}>
                  <Icon size={19} className="shrink-0" />
                  {!collapsed && <span className="flex-1 text-left">{t.label}</span>}
                  <Badge value={counts[t.badge]} className={collapsed ? "absolute -right-1 -top-1" : ""} />
                </button>
              </div>
            );
          })}
        </nav>
        <button type="button" onClick={fold} className={`${item} m-3 w-auto text-neutral-500 hover:bg-neutral-100 ${collapsed ? "justify-center" : ""}`} aria-label={collapsed ? "Déplier le menu" : "Replier le menu"}>
          {collapsed ? <PanelLeftOpen size={19} /> : <><PanelLeftClose size={19} /> Replier</>}
        </button>
      </aside>

      <div className={`flex min-h-dvh flex-col transition-[padding] print:!pl-0 ${collapsed ? "lg:pl-[72px]" : "lg:pl-64"}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-1 border-b border-neutral-200 bg-surface/90 px-3 backdrop-blur sm:px-6 print:hidden">
          <div className="mr-auto min-w-0">
            <p className="text-[11px] text-neutral-500">Administration</p>
            <h1 className="truncate text-lg font-bold leading-tight">{TABS[tab].label}</h1>
          </div>
          <button type="button" onClick={refresh} aria-label="Actualiser" title="Actualiser" className="rounded-lg p-2 hover:bg-neutral-100"><RefreshCw size={19} /></button>
          <ThemeButton className="rounded-lg p-2 hover:bg-neutral-100" />
          <div className="relative">
            <button type="button" onClick={() => setMenu(menu === "alerts" ? null : "alerts")} aria-label={`Alertes : ${total}`} aria-expanded={menu === "alerts"} className="relative rounded-lg p-2 hover:bg-neutral-100">
              <Bell size={20} />
              <Badge value={total} className="absolute -right-0.5 -top-0.5" />
            </button>
            {menu === "alerts" && (
              <div className={drop}>
                {!alerts.length && <p className="p-3 text-sm text-neutral-500">Rien à traiter.</p>}
                {alerts.map(([key, label, n]) => <button key={key} type="button" onClick={() => go(key)} className={`${item} hover:bg-neutral-100`}><strong>{n}</strong> {label}</button>)}
              </div>
            )}
          </div>
          <div className="relative ml-1">
            <button type="button" onClick={() => setMenu(menu === "profile" ? null : "profile")} aria-label="Mon compte" aria-expanded={menu === "profile"} className="flex items-center gap-2 rounded-full p-1 hover:bg-neutral-100">
              <Avatar account={account} />
              <span className="hidden text-left text-xs leading-tight sm:block">
                <strong className="block max-w-32 truncate">{me.display_name}</strong>
                <span className="text-neutral-500">{ROLES[role]}</span>
              </span>
            </button>
            {menu === "profile" && (
              <div className={drop}>
                <button type="button" onClick={() => go("profile")} className={`${item} hover:bg-neutral-100`}><UserCircle size={18} /> Mon profil</button>
                <Link to={`/profil/${me.id}`} className={`${item} hover:bg-neutral-100`}><ExternalLink size={18} /> Voir ma page publique</Link>
                <Link to="/" className={`${item} hover:bg-neutral-100`}><Home size={18} /> Retour à l'application</Link>
                <button type="button" onClick={signOut} className={`${item} text-red-600 hover:bg-neutral-100`}><LogOut size={18} /> Se déconnecter</button>
              </div>
            )}
          </div>
        </header>
        {(menu === "alerts" || menu === "profile") && <button type="button" aria-label="Fermer le menu" onClick={() => setMenu(null)} className="fixed inset-0 z-20 cursor-default" />}

        <main className="w-full max-w-6xl flex-1 px-3 py-4 pb-24 sm:px-6 lg:pb-8">
          <section key={`${tab}-${version}`} className="anim-page min-w-0">
            <Current uid={me.id} me={me} isAdmin={role === "admin"} go={go} reload={reload} />
          </section>
        </main>

        <footer className="hidden flex-wrap gap-x-5 gap-y-1 border-t border-neutral-200 bg-surface px-6 py-4 text-xs text-neutral-500 lg:flex print:hidden">
          <span className="mr-auto">© {new Date().getFullYear()} Tosunga Ye · Tableau de bord</span>
          <Link to="/faq">Aide</Link>
          <Link to="/conditions">Conditions</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <Link to="/transparence">Transparence</Link>
        </footer>
      </div>

      <nav aria-label="Navigation du tableau de bord" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-neutral-200 bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden">
        {bottom.map((key) => {
          const Icon = TABS[key].icon;
          return (
            <button key={key} type="button" aria-current={tab === key ? "page" : undefined} onClick={() => go(key)} className={`relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${tab === key ? "text-emerald-600" : "text-neutral-600"}`}>
              <Icon size={21} /> {TABS[key].short || TABS[key].label}
              <Badge value={counts[TABS[key].badge]} className="absolute left-1/2 top-0.5 ml-1" />
            </button>
          );
        })}
        <button type="button" onClick={() => setMenu("more")} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${bottom.includes(tab) ? "text-neutral-600" : "text-emerald-600"}`}>
          <MoreHorizontal size={21} /> Plus
        </button>
      </nav>
      {menu === "more" && (
        <Sheet title="Toutes les rubriques" onClose={() => setMenu(null)}>
          <div className="grid grid-cols-3 gap-2">
            {tabs.map(([key, t]) => {
              const Icon = t.icon;
              return (
                <button key={key} type="button" onClick={() => go(key)} className={`relative flex flex-col items-center gap-1 rounded-2xl border p-3 text-center text-xs font-semibold ${tab === key ? "border-emerald-600 text-emerald-700" : "border-neutral-200"}`}>
                  <Icon size={22} /> {t.label}
                  <Badge value={counts[t.badge]} className="absolute right-1 top-1" />
                </button>
              );
            })}
          </div>
        </Sheet>
      )}
    </div>
  );
}

function Panel({ uid }) {
  const query = useQuery(() => load(uid), [uid]);
  return (
    <div className="min-h-dvh bg-neutral-50 text-neutral-900">
      <Loaded query={query}>
        {({ role, me, counts }) => (ROLES[role] && me
          ? <Dashboard role={role} me={me} counts={counts} reload={query.reload} />
          : <div className="mx-auto max-w-xl px-4 py-16"><Empty>Cet espace est réservé à l'équipe Tosunga Ye. <Link to="/" className="font-semibold text-emerald-700">Retour à l'accueil</Link></Empty></div>)}
      </Loaded>
    </div>
  );
}

export default function Admin() {
  const session = useSession();
  if (session === undefined) return <Loader />;
  if (!session) return <Navigate to="/login" replace state={{ from: "/admin" }} />;
  return <Panel uid={session.user.id} />;
}
