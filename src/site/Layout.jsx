import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { HandHeart, Home, LifeBuoy, Menu, Newspaper, User, X } from "lucide-react";
import Brand from "./Brand";
import Footer from "./Footer";
import { useSession } from "./api";
import { ThemeButton } from "./theme";
import { button } from "./ui";

const LINKS = [["/cagnottes", "Causes"], ["/demander-aide", "Demander de l'aide"], ["/comment-ca-marche", "Comment ça marche"], ["/transparence", "Transparence"], ["/blog", "Actualités"], ["/contact", "Contact"]];

const TABS = [["/", Home, "Accueil"], ["/cagnottes", HandHeart, "Causes"], ["/demander-aide", LifeBuoy, "Aide"], ["/blog", Newspaper, "Actualités"], ["/profil", User, "Profil"]];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const session = useSession();
  const account = session ? ["/profil", "Mon profil"] : ["/login", "Se connecter"];
  const linkClass = ({ isActive }) => `px-3 py-2.5 rounded-lg text-sm font-semibold ${isActive ? "text-emerald-700 bg-emerald-50" : "text-neutral-700 hover:bg-neutral-100"}`;

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50 text-neutral-900 pb-16 lg:pb-0">
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-6xl h-16 px-3 sm:px-4 flex items-center gap-2">
          <Link to="/" aria-label="Tosunga Ye, accueil" className="mr-auto"><Brand tagline="hidden min-[400px]:block" /></Link>
          <nav aria-label="Navigation principale" className="hidden xl:flex items-center whitespace-nowrap">
            {LINKS.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
          </nav>
          <ThemeButton />
          <Link to={account[0]} className={`${button} !hidden whitespace-nowrap !py-2 !px-3.5 sm:!inline-flex`}>{account[1]}</Link>
          <button type="button" className="xl:hidden p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav aria-label="Menu mobile" className="anim-page xl:hidden flex flex-col border-t border-neutral-200 p-2" onClick={() => setOpen(false)}>
            <NavLink to="/" end className={linkClass}>Accueil</NavLink>
            {[...LINKS, ["/faq", "Centre d'aide"], ["/a-propos", "À propos"], ["/conditions", "Conditions"], ["/confidentialite", "Confidentialité"]].map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
          </nav>
        )}
      </header>
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <nav aria-label="Menu principal" className="lg:hidden fixed bottom-0 inset-x-0 z-30 flex border-t border-neutral-200 bg-surface pb-[env(safe-area-inset-bottom)]">
        {TABS.map(([to, icon, label]) => {
          const Icon = icon;
          return (
            <NavLink key={label} to={to} end={to === "/"} className={({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${isActive ? "text-emerald-600" : "text-neutral-600"}`}>
              <Icon size={21} /> {label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
