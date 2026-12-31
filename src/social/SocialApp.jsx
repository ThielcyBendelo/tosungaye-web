import { useCallback, useState } from "react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Heart, Home, PlaySquare, Plus, Search, Send, User } from "lucide-react";
import DonateModal from "../site/DonateModal";
import Messages from "./Messages";
import Calls from "./Calls";
import OrgBanner from "./OrgBanner";
import useSocial from "./useSocial";
import Brand from "../site/Brand";
import Loader from "../site/Loader";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";
import Sheet from "./Sheet";
import Profile from "./Profile";
import Avatar from "./Avatar";
import Explore from "./Explore";
import Reels from "./Reels";
import Stories from "./Stories";
import Welcome from "./Welcome";
import useInbox from "./useInbox";
import { SideNav } from "./Desktop";
import HomeDesktop from "./HomeDesktop";
import useDesktop from "./useDesktop";

const FILTERS = { all: "Pour vous", following: "Suivi(e)s", favorites: "Favoris" };

const LINKS = [["/", Home, "Accueil"], ["/reels", PlaySquare, "Reels"], ["/messages", Send, "Messages"], ["/explorer", Search, "Explorer"], ["/profil", User, "Profil"]];

const Empty = ({ children }) => <p className="px-6 py-16 text-center text-sm text-neutral-500">{children}</p>;

function Posts({ posts, social, onSupport, empty }) {
  if (social.loading) return <Loader />;
  const visible = posts.filter((p) => !social.hidden[p.id] && social.canSee(p.authorId));
  if (!visible.length) return <Empty>{empty}</Empty>;
  return visible.map((p) => <PostCard key={p.id} post={p} social={social} onSupport={onSupport} />);
}

export default function SocialApp() {
  const social = useSocial();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [creating, setCreating] = useState(null); // "menu" | "post" | "reel"
  const { pathname } = useLocation();
  const isProfile = pathname.startsWith("/profil");
  const isReels = pathname === "/reels";
  // Seul l'accueil garde la barre du haut ; les autres écrans ont la leur.
  const isHome = pathname === "/";
  const desktop = useDesktop();
  // Sur grand écran, tout sauf les reels occupe la largeur à côté du menu.
  const width = isReels ? "max-w-xl" : `${isProfile ? "max-w-3xl" : "max-w-xl"} lg:max-w-none`;
  const inbox = useInbox(social.remote && social.signedIn ? social.me.id : null);
  const { unread } = inbox;
  const [supported, setSupported] = useState(null);
  const closeCreate = useCallback(() => setCreating(null), []);
  const openNotifications = () => { setNotifications(true); social.markNotifsSeen(); };

  const feed = social.posts.filter((p) =>
    filter === "following" ? social.follows[p.authorId] === "following"
    : filter === "favorites" ? social.favorites[p.authorId]
    : true
  );
  const shared = { social, onSupport: setSupported };
  const emptyFeed = filter === "following" ? "Suivez des comptes dans la recherche pour voir leurs publications ici." : filter === "favorites" ? "Ajoutez des comptes à vos favoris avec le menu d'une publication." : "Aucune publication.";

  const navClass = ({ isActive }) => `relative flex-1 flex justify-center py-3 ${isActive ? "text-emerald-600" : "text-neutral-800"}`;

  return (
    <div className="min-h-dvh bg-neutral-50 text-neutral-900 lg:flex lg:justify-center">
      <SideNav links={LINKS} unread={unread} social={social} onCreate={setCreating} onNotifications={openNotifications} />
      <div className="flex-1 min-w-0">
      {/* Barre supérieure mobile de l'accueil */}
      <header className={`lg:hidden sticky top-0 z-30 bg-surface border-b border-neutral-200 ${isHome ? "" : "hidden"}`}>
        <div className="max-w-xl mx-auto flex items-center justify-between px-2 h-16">
          <button type="button" onClick={() => setCreating("menu")} aria-label="Créer une publication" className="p-2.5">
            <Plus size={26} />
          </button>
          <div className="relative">
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-haspopup="true" aria-expanded={menuOpen} className="flex items-center gap-1 py-1 px-2">
              <Brand /> <ChevronDown size={18} />
            </button>
            {menuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-44 bg-surface border border-neutral-200 rounded-2xl shadow-lg py-1">
                {Object.entries(FILTERS).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => { setFilter(key); setMenuOpen(false); navigate("/"); }}
                    className={`block w-full text-left px-4 py-3 text-sm font-semibold ${filter === key ? "text-emerald-600" : ""}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" onClick={openNotifications} aria-label="Notifications" className="relative p-2.5">
            <Heart size={25} />
            {!social.seenNotifs && <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500" />}
          </button>
        </div>
      </header>

      <main className={`mx-auto bg-surface sm:bg-transparent ${isReels ? "pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0" : `pb-20 lg:pb-0 sm:pt-4 lg:pt-0 lg:min-h-dvh ${isHome ? "" : "lg:bg-surface"}`} ${width}`}>
        {(isHome || isProfile) && social.remote && social.signedIn && social.me.type === "organisation" && <OrgBanner key={social.me.id} uid={social.me.id} />}
        <Routes>
          <Route
            path="/"
            element={desktop ? (
              <HomeDesktop
                {...shared}
                posts={feed} filters={FILTERS} filter={filter} onFilter={setFilter}
                onCreate={setCreating} onNotifications={openNotifications} empty={emptyFeed}
              />
            ) : (
              <>
                {!social.signedIn && <Welcome />}
                <Stories social={social} />
                {filter !== "all" && <p className="px-3 py-2 text-xs font-bold text-neutral-500">{FILTERS[filter]}</p>}
                <Posts {...shared} posts={feed} empty={emptyFeed} />
              </>
            )}
          />
          <Route path="/reels" element={<Reels {...shared} onCreate={setCreating} />} />
          <Route path="/messages" element={<Messages social={social} inbox={inbox} />} />
          <Route path="/explorer" element={<Explore {...shared} />} />
          <Route path="/profil" element={<Profile key="moi" {...shared} onCreate={setCreating} />} />
          <Route path="/profil/:accountId" element={<Profile key={pathname} {...shared} onCreate={setCreating} />} />
        </Routes>
      </main>
      </div>
      <nav aria-label="Menu principal" className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-neutral-200 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-xl mx-auto flex">
          {LINKS.map(([to, icon, label]) => {
            const Icon = icon;
            return (
            <NavLink key={to} to={to} end={to === "/"} aria-label={label} className={navClass}>
              {to === "/profil" && social.signedIn ? <Avatar account={social.me} size="w-7 h-7 text-xs" /> : <Icon size={25} />}
              {to === "/messages" && unread && <span aria-label="Messages non lus" className="absolute top-2.5 left-1/2 ml-1.5 w-2.5 h-2.5 rounded-full bg-red-500" />}
            </NavLink>
            );
          })}
        </div>
      </nav>

      {creating && <CreatePost key={creating} kind={creating} social={social} onKind={setCreating} onClose={closeCreate} onPublished={() => { closeCreate(); setFilter("all"); navigate("/"); }} />}
      {notifications && (
        <Sheet title="Notifications" onClose={() => setNotifications(false)}>
          {social.remote ? (
            social.requests.length ? (
              social.requests.map((r) => (
                <div key={r.follower_id} className="flex items-center gap-2 py-2 border-b border-neutral-100 text-sm">
                  <span className="flex-1">{social.account(r.follower_id)?.handle || "Un compte"} demande à vous suivre</span>
                  <button type="button" className="font-bold text-emerald-700 px-2" onClick={() => social.answerRequest(r.follower_id, true)}>Accepter</button>
                  <button type="button" className="text-neutral-500 px-2" onClick={() => social.answerRequest(r.follower_id, false)}>Refuser</button>
                </div>
              ))
            ) : (
              <p className="text-sm text-neutral-500">Aucune nouvelle demande.</p>
            )
          ) : (
            <>
              <p className="text-sm text-neutral-500 mb-3">Exemples de démonstration</p>
              {["patient.k a aimé votre publication", "grace.m a commenté une cause que vous suivez", "entraide.lshi s'est abonné à votre compte"].map((n) => (
                <p key={n} className="text-sm py-2 border-b border-neutral-100">{n}</p>
              ))}
            </>
          )}
        </Sheet>
      )}

      {social.remote && social.signedIn && <Calls key={social.me.id} social={social} enabled={inbox.rich} />}

      {supported && <DonateModal key={supported.id} campaign={supported} onClose={() => setSupported(null)} />}
    </div>
  );
}
