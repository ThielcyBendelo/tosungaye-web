// Vue d'ensemble : indicateurs sur la période, évolution, files à traiter.
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download, FileText, Flag, HandCoins, Image as ImageIcon, Mail, Printer, UserPlus } from "lucide-react";
import { supabase } from "../lib/supabase";
import { day, money, useQuery } from "./api";
import { Bars, TimeChart } from "./charts";
import { exportCsv } from "./csv";
import { card, ghost, Loaded, Progress } from "./ui";

const DAY = 86400000;
const PERIODS = [[7, "7 jours"], [30, "30 jours"], [90, "90 jours"]];

// Regroupe par jour (ou par semaine sur 90 jours) les lignes de la période.
const series = (rows, days, value = () => 1) => {
  const step = days > 45 ? 7 : 1;
  const count = Math.ceil(days / step);
  const today = new Date();
  today.setHours(24, 0, 0, 0);
  const start = today.getTime() - count * step * DAY;
  const out = Array.from({ length: count }, (_, i) => {
    const date = new Date(start + i * step * DAY + DAY / 2);
    return { key: i, label: date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }), value: 0 };
  });
  rows.forEach((r) => {
    const i = Math.floor((Date.parse(r.created_at) - start) / (step * DAY));
    if (out[i]) out[i].value += value(r);
  });
  return out;
};

// Total de la période et de la période précédente, pour l'évolution.
const compare = (rows, days, value = () => 1) => {
  const now = Date.now();
  let current = 0;
  let previous = 0;
  rows.forEach((r) => {
    const age = (now - Date.parse(r.created_at)) / DAY;
    if (age < days) current += value(r);
    else if (age < days * 2) previous += value(r);
  });
  return { current, previous };
};

function Stat({ label, icon, current, previous, format = (v) => v.toLocaleString("fr-FR") }) {
  const Icon = icon;
  const delta = previous ? Math.round(((current - previous) / previous) * 100) : null;
  return (
    <div className={`${card} p-4`}>
      <span className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={18} /></span>
        {delta !== null && (
          <span className={`flex items-center gap-0.5 text-xs font-bold ${delta >= 0 ? "text-emerald-700" : "text-red-600"}`}>
            {delta >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{delta > 0 && "+"}{delta} %
          </span>
        )}
      </span>
      <span className="mt-3 block truncate text-2xl font-bold">{format(current)}</span>
      <span className="text-xs text-neutral-500">{label}</span>
    </div>
  );
}

const load = async (isAdmin) => {
  const none = Promise.resolve({ data: [] });
  const results = await Promise.all([
    supabase.rpc("admin_overview"),
    supabase.rpc("admin_campaigns"),
    supabase.from("posts").select("created_at").order("created_at", { ascending: false }).limit(1000),
    isAdmin ? supabase.rpc("admin_users") : none,
    isAdmin ? supabase.rpc("admin_donations") : none,
    isAdmin ? supabase.rpc("admin_journal") : none,
  ]);
  const failed = results.find((r) => r.error);
  if (failed) return failed;
  const [overview, campaigns, posts, users, donations, journal] = results.map((r) => r.data);
  return { data: { overview: overview || {}, campaigns, posts, users, donations, journal } };
};

export default function Overview({ go, isAdmin }) {
  const query = useQuery(() => load(isAdmin));
  const [days, setDays] = useState(30);
  const [currency, setCurrency] = useState("USD");

  return (
    <Loaded query={query}>
      {({ overview: o, campaigns, posts, users, donations, journal }) => {
        const paid = donations.filter((d) => d.status === "success");
        const inCurrency = paid.filter((d) => d.currency === currency);
        const amount = (d) => Number(d.net_amount);
        const pending = campaigns.filter((c) => c.status === "pending");
        const count = (status) => campaigns.filter((c) => c.status === status).length;
        const top = campaigns.filter((c) => c.status === "verified")
          .map((c) => ({ ...c, currentAmount: Number(c.current_amount), targetAmount: Number(c.target_amount) }))
          .sort((a, b) => b.currentAmount / b.targetAmount - a.currentAmount / a.targetAmount).slice(0, 5);
        const report = () => exportCsv(`rapport-${days}-jours`, series(posts, days).map((row, i) => ({
          date: row.label,
          publications: row.value,
          dossiers: series(campaigns, days)[i].value,
          ...(isAdmin && { inscriptions: series(users, days)[i].value, [`dons_${currency}`]: series(inCurrency, days, amount)[i].value }),
        })));

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <div role="group" aria-label="Période" className="mr-auto flex rounded-xl border border-neutral-200 bg-surface p-1">
                {PERIODS.map(([value, label]) => (
                  <button key={value} type="button" aria-pressed={days === value} onClick={() => setDays(value)} className={`rounded-lg px-3 py-1.5 text-xs font-bold ${days === value ? "bg-emerald-600 text-white" : "text-neutral-600"}`}>{label}</button>
                ))}
              </div>
              <button type="button" className={ghost} onClick={report}><Download size={16} /> CSV</button>
              <button type="button" className={ghost} onClick={() => window.print()}><Printer size={16} /> Imprimer</button>
            </div>

            <div className="anim-list grid grid-cols-2 gap-3 xl:grid-cols-4">
              <Stat label="Nouveaux dossiers" icon={FileText} {...compare(campaigns, days)} />
              <Stat label="Publications" icon={ImageIcon} {...compare(posts, days)} />
              {isAdmin && <Stat label="Nouveaux comptes" icon={UserPlus} {...compare(users, days)} />}
              {isAdmin && <Stat label={`Dons confirmés (${currency})`} icon={HandCoins} {...compare(inCurrency, days, amount)} format={(v) => money(v, currency)} />}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[["Dossiers à vérifier", pending.length, FileText, "causes"], ["Messages à traiter", o.messages, Mail, "messages"], ["Signalements", o.reports, Flag, "reports"]].map(([label, value, icon, target]) => {
                const Icon = icon;
                return (
                  <button key={label} type="button" onClick={() => go(target)} className={`${card} hover-lift flex flex-col gap-1 p-3 text-left sm:flex-row sm:items-center sm:gap-3`}>
                    <Icon size={20} className={value ? "text-amber-600" : "text-neutral-400"} />
                    <span><strong className="block text-xl">{value ?? 0}</strong><span className="text-xs text-neutral-500">{label}</span></span>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {isAdmin && (
                <TimeChart
                  kind="area"
                  title="Dons confirmés"
                  rows={series(inCurrency, days, amount)}
                  format={(v) => money(v, currency)}
                  action={<select aria-label="Devise" value={currency} onChange={(e) => setCurrency(e.target.value)} className="rounded-lg border border-neutral-300 bg-surface px-2 py-1 text-xs print:hidden"><option>USD</option><option>CDF</option></select>}
                />
              )}
              {isAdmin && <TimeChart title="Inscriptions" rows={series(users, days)} />}
              <TimeChart title="Publications" rows={series(posts, days)} />
              <TimeChart title="Dossiers déposés" rows={series(campaigns, days)} />
              <Bars title="Causes par catégorie" rows={o.categories || []} />
              <Bars title="Décisions sur les dossiers" rows={[
                { label: "En attente", value: count("pending"), color: "bg-amber-500" },
                { label: "Vérifiées", value: count("verified"), color: "bg-emerald-600" },
                { label: "Refusées", value: count("rejected"), color: "bg-red-500" },
              ]} />
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <section className={`${card} p-4`}>
                <h2 className="mb-2 text-sm font-bold">Causes les plus avancées</h2>
                {!top.length && <p className="py-4 text-sm text-neutral-500">Aucune cause vérifiée.</p>}
                <ul className="space-y-3">{top.map((c) => <li key={c.id}><p className="truncate text-xs font-semibold">{c.title}</p><Progress campaign={c} /></li>)}</ul>
              </section>
              <section className={`${card} p-4`}>
                <h2 className="mb-2 text-sm font-bold">En attente de décision</h2>
                {!pending.length && <p className="py-4 text-sm text-neutral-500">Tout est traité.</p>}
                <ul className="divide-y divide-neutral-100">
                  {pending.slice(0, 5).map((c) => (
                    <li key={c.id} className="flex items-center gap-2 py-2 text-sm">
                      <span className="min-w-0 flex-1"><strong className="block truncate">{c.title}</strong><span className="text-xs text-neutral-500">{c.city} · {day(c.created_at)}</span></span>
                      <button type="button" onClick={() => go("causes")} className="shrink-0 text-xs font-bold text-emerald-700">Examiner</button>
                    </li>
                  ))}
                </ul>
              </section>
              {isAdmin && (
                <section className={`${card} p-4 xl:col-span-2`}>
                  <div className="mb-2 flex justify-between"><h2 className="text-sm font-bold">Activité récente de l'équipe</h2><button type="button" onClick={() => go("journal")} className="text-xs font-bold text-emerald-700 print:hidden">Tout voir</button></div>
                  {!journal.length && <p className="py-4 text-sm text-neutral-500">Aucune action.</p>}
                  <ul className="divide-y divide-neutral-100">
                    {journal.slice(0, 5).map((l) => <li key={l.id} className="py-2 text-xs"><span className="block break-words">{l.action}</span><span className="text-neutral-500">@{l.actor} · {new Date(l.created_at).toLocaleString("fr-FR")}</span></li>)}
                  </ul>
                </section>
              )}
            </div>
          </div>
        );
      }}
    </Loaded>
  );
}
