// Colonnes visibles uniquement sur grand écran (1024 px et plus).
import { Link, NavLink } from "react-router-dom";
import { HandHeart, Heart, LifeBuoy, PlusSquare, ShieldCheck } from "lucide-react";
import { ThemeButton } from "../site/theme";
import Brand from "../site/Brand";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";

const item = "flex items-center gap-4 w-full rounded-xl px-3 py-3 text-sm hover:bg-neutral-100";

export function SideNav({ links, unread, social, onCreate, onNotifications }) {
  return (
    <aside className="hidden lg:flex flex-col gap-1 sticky top-0 h-dvh w-60 shrink-0 border-r border-neutral-200 bg-surface p-3">
      <Link to="/" aria-label="Tosunga Ye, accueil" className="px-2 pb-4 pt-2"><Brand /></Link>
      <nav aria-label="Menu principal" className="flex flex-col gap-1">
        {links.map(([to, icon, label]) => {
          const Icon = icon;
          return (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `${item} ${isActive ? "font-bold text-emerald-700 bg-emerald-50" : ""}`}>
              <Icon size={24} /> {label}
              {to === "/messages" && unread && <span aria-label="Messages non lus" className="ml-auto w-2.5 h-2.5 rounded-full bg-red-500" />}
            </NavLink>
          );
        })}
      </nav>
      <button type="button" onClick={onNotifications} className={item}>
        <span className="relative">
          <Heart size={24} />
          {!social.seenNotifs && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500" />}
        </span>
        Notifications
      </button>
      <button type="button" onClick={() => onCreate("menu")} className={item}><PlusSquare size={24} /> Créer</button>
      {social.isStaff && <Link to="/admin" className={item}><ShieldCheck size={24} /> Administration</Link>}
      <ThemeButton className={item} showLabel />
      <Link to="/cagnottes" className={`${item} mt-auto`}><HandHeart size={24} /> Toutes les causes</Link>
      <Link to="/demander-aide" className={item}><LifeBuoy size={24} /> Demander de l'aide</Link>
    </aside>
  );
}

export function RightRail({ social, onSupport }) {
  const urgent = social.posts.filter((p) => p.campaign.verified && !social.hidden[p.id] && social.canSee(p.authorId)).slice(0, 3);
  return (
    <aside className="hidden xl:block sticky top-0 h-dvh overflow-y-auto w-80 shrink-0 p-4 space-y-6">
      <Link to="/profil" className="flex items-center gap-3">
        <Avatar account={social.me} size="w-12 h-12 text-lg" />
        <span className="text-sm"><strong className="block">{social.me.handle}</strong><span className="text-neutral-500">{social.me.name}</span></span>
      </Link>
      <section>
        <h2 className="text-sm font-bold text-neutral-500 mb-2">Comptes à découvrir</h2>
        {social.others.filter((a) => !social.follows[a.id]).map((a) => (
          <div key={a.id} className="flex items-center gap-2 py-1.5">
            <Link to={`/profil/${a.id}`} className="flex items-center gap-2 flex-1 min-w-0">
              <Avatar account={a} size="w-9 h-9 text-sm" />
              <span className="truncate text-xs font-bold">{a.name}</span>
            </Link>
            <FollowButton id={a.id} social={social} />
          </div>
        ))}
      </section>
      {urgent.length > 0 && <section>
        <h2 className="text-sm font-bold text-neutral-500 mb-2">Causes à soutenir</h2>
        {urgent.map(({ id, campaign }) => (
          <div key={id} className="border border-neutral-200 bg-surface rounded-xl p-3 mb-2">
            <p className="text-xs font-bold line-clamp-2">{campaign.title}</p>
            <button type="button" onClick={() => onSupport(campaign)} className="mt-2 w-full min-h-9 rounded-lg bg-emerald-600 text-white text-xs font-bold">Soutenir la cause</button>
          </div>
        ))}
      </section>}
    </aside>
  );
}
