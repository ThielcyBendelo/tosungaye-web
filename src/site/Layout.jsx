import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useSession } from "./api";
import { ThemeButton } from "./theme";
import { button } from "./ui";

const LINKS = [["/cagnottes", "Causes"], ["/demander-aide", "Demander de l'aide"], ["/comment-ca-marche", "Comment ça marche"], ["/transparence", "Transparence"], ["/blog", "Actualités"], ["/contact", "Contact"]];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const session = useSession();
  const account = session ? ["/profil", "Mon profil"] : ["/login", "Se connecter"];
  const linkClass = ({ isActive }) => `px-3 py-2.5 rounded-lg text-sm font-semibold ${isActive ? "text-emerald-700 bg-emerald-50" : "text-neutral-700 hover:bg-neutral-100"}`;

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-5xl h-14 px-4 flex items-center gap-2">
          <Link to="/" className="font-bold text-lg mr-auto">Tosunga <span className="text-emerald-600">Ye</span></Link>
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center">
            {LINKS.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
          </nav>
          <ThemeButton />
          <Link to={account[0]} className={`${button} !py-2 !px-3.5`}>{account[1]}</Link>
          <button type="button" className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav aria-label="Menu mobile" className="anim-page lg:hidden flex flex-col border-t border-neutral-200 p-2" onClick={() => setOpen(false)}>
            <NavLink to="/" end className={linkClass}>Accueil</NavLink>
            {LINKS.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
          </nav>
        )}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-neutral-200 bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-500">
          <span className="mr-auto">© {new Date().getFullYear()} Tosunga Ye</span>
          <Link to="/a-propos">À propos</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
