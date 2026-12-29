// Menu latéral visible uniquement sur grand écran (1024 px et plus).
import { Link, NavLink } from "react-router-dom";
import { HandHeart, Heart, LifeBuoy, PlusSquare, ShieldCheck } from "lucide-react";
import { ThemeButton } from "../site/theme";
import Brand from "../site/Brand";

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
      <p className="flex flex-wrap gap-x-3 px-3 pt-1 text-[11px] text-neutral-500">
        <Link to="/a-propos" className="hover:underline">À propos</Link>
        <Link to="/confidentialite" className="hover:underline">Confidentialité</Link>
        <Link to="/conditions" className="hover:underline">Conditions</Link>
      </p>
    </aside>
  );
}
