// Éléments visuels communs à toutes les pages.
import { Link } from "react-router-dom";
import { MapPin, ShieldCheck } from "lucide-react";
import { money } from "./api";
import Loader from "./Loader";
import Photo from "../social/Photo";

export const input = "w-full rounded-xl border border-neutral-300 bg-surface px-3.5 py-2.5 text-base sm:text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";
export const button = "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50";
export const ghost = "inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-surface px-4 py-2.5 text-sm font-semibold hover:border-neutral-900";
export const card = "rounded-2xl border border-neutral-200 bg-surface";

export const Page = ({ title, intro, narrow, children }) => (
  <div className={`anim-page mx-auto px-4 py-6 sm:py-10 ${narrow ? "max-w-xl" : "max-w-5xl"}`}>
    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
    <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-emerald-600 to-teal-400" />
    {intro && <p className="mt-3 text-base sm:text-lg text-neutral-700 max-w-2xl">{intro}</p>}
    <div className="mt-6">{children}</div>
  </div>
);

// Avec « icon », le champ affiche une icône à gauche.
export const Field = ({ label, icon, hint, children }) => {
  const Icon = icon;
  return (
    <label className="block group">
      <span className="mb-1 flex justify-between gap-2 text-xs font-semibold text-neutral-700">
        {label}
        {hint && <span className="font-normal text-neutral-500">{hint}</span>}
      </span>
      <span className={`relative block ${Icon ? "[&_input]:pl-10 [&_select]:pl-10 [&_textarea]:pl-10" : ""}`}>
        {Icon && <Icon size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 sm:top-3 text-neutral-400 group-focus-within:text-emerald-600" />}
        {children}
      </span>
    </label>
  );
};

export const Empty = ({ children }) => <p className={`${card} px-6 py-12 text-center text-sm text-neutral-500`}>{children}</p>;

// Affiche chargement, erreur ou liste vide avant le contenu.
export const Loaded = ({ query, empty, children }) => {
  if (query.loading) return <Loader />;
  if (query.error) return <Empty>{query.error}</Empty>;
  if (empty && !query.data?.length) return <Empty>{empty}</Empty>;
  return children(query.data);
};

export const Progress = ({ campaign }) => {
  const percent = Math.min(100, Math.round((campaign.currentAmount / campaign.targetAmount) * 100) || 0);
  return (
    <div>
      <div className="h-2 rounded-full bg-neutral-200 overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-neutral-600">
        <strong className="text-neutral-900">{money(campaign.currentAmount, campaign.currency)}</strong> sur {money(campaign.targetAmount, campaign.currency)} · {percent} %
      </p>
    </div>
  );
};

export const Cover = ({ media, className }) => {
  if (!media) return null;
  return media.type === "video"
    ? <video src={media.url} muted playsInline preload="metadata" className={className} />
    : <Photo src={media.url} className={className} />;
};

export const CampaignTile = ({ campaign, onSupport }) => (
  <article className={`${card} hover-lift overflow-hidden flex flex-col`}>
    <Link to={`/cagnottes/${campaign.id}`} className="block aspect-[4/3] bg-emerald-50">
      <Cover media={campaign.media} className="h-full w-full object-contain" />
    </Link>
    <div className="p-4 flex-1 flex flex-col gap-3">
      <p className="flex items-center gap-3 text-xs text-neutral-500">
        <span className="flex items-center gap-1 font-semibold text-emerald-700"><ShieldCheck size={14} /> Vérifiée</span>
        <span className="flex items-center gap-1"><MapPin size={13} /> {campaign.city}</span>
        <span>{campaign.category}</span>
      </p>
      <h2 className="font-bold leading-snug"><Link to={`/cagnottes/${campaign.id}`}>{campaign.title}</Link></h2>
      <div className="mt-auto space-y-3">
        <Progress campaign={campaign} />
        <button type="button" className={`${button} w-full`} onClick={() => onSupport(campaign)}>Soutenir la cause</button>
      </div>
    </div>
  </article>
);
