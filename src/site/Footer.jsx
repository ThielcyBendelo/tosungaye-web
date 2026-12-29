// Pied de page complet, affiché sur grand écran seulement (le mobile a sa barre inférieure).
import { Link } from "react-router-dom";
import { ArrowUp, HandHeart, Mail, ShieldCheck } from "lucide-react";
import { supabase } from "../lib/supabase";
import { money, useQuery } from "./api";

const COLUMNS = [
  ["Découvrir", [["/", "Fil d'actualité"], ["/cagnottes", "Toutes les causes"], ["/reels", "Reels"], ["/blog", "Actualités"]]],
  ["Participer", [["/demander-aide", "Demander de l'aide"], ["/register", "Créer un compte"], ["/comment-ca-marche", "Comment ça marche"], ["/faq", "Centre d'aide"]]],
  ["Confiance", [["/transparence", "Transparence"], ["/conditions", "Conditions d'utilisation"], ["/confidentialite", "Confidentialité"], ["/a-propos", "À propos"]]],
];

function Figures() {
  const query = useQuery(() => (supabase ? supabase.rpc("site_stats") : Promise.resolve({ data: [] })));
  const stats = query.data?.[0];
  if (!stats) return null;
  return (
    <dl className="mt-4 flex gap-6">
      {[["Causes vérifiées", stats.verified_causes], ["Dons", stats.donations], ["Collecté", money(stats.total_usd, "USD")]].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-xs text-neutral-500">{label}</dt>
          <dd className="text-lg font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Footer() {
  return (
    <footer className="hidden border-t border-neutral-200 bg-surface lg:block">
      <div className="mx-auto grid max-w-5xl grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 px-4 py-10">
        <div>
          <p className="text-xl font-bold">Tosunga <span className="text-emerald-600">Ye</span></p>
          <p className="mt-2 text-sm text-neutral-500">L'entraide vérifiée en RDC, en USD et en CDF.</p>
          <Figures />
          <div className="mt-4 flex gap-2">
            <Link to="/demander-aide" className="flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white"><HandHeart size={15} /> Demander de l'aide</Link>
            <Link to="/contact" className="flex items-center gap-2 rounded-xl border border-neutral-300 px-3 py-2 text-xs font-bold"><Mail size={15} /> Contact</Link>
          </div>
        </div>
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-sm font-bold">{title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-500">
              {links.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-emerald-700">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4 text-xs text-neutral-500">
          <span>© {new Date().getFullYear()} Tosunga Ye</span>
          <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-emerald-600" /> Les causes sont vérifiées avant l'ouverture aux dons</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="ml-auto flex items-center gap-1 font-bold"><ArrowUp size={14} /> Haut de page</button>
        </div>
      </div>
    </footer>
  );
}
