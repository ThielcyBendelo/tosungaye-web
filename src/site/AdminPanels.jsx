// Panneaux d'administration : statistiques, comptes, dons, journal et réglages.
import { useState } from "react";
import { toast } from "react-toastify";
import { Download, FileText, Flag, Mail, Search, ShieldCheck, Users } from "lucide-react";
import { supabase } from "../lib/supabase";
import { day, explain, money, run, useQuery } from "./api";
import { card, Empty, Field, ghost, input, Loaded } from "./ui";

const exportCsv = (name, rows) => {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  // Une cellule commençant par = + - @ serait exécutée comme formule par un tableur.
  const cell = (v) => `"${String(v ?? "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const text = [keys.join(";"), ...rows.map((r) => keys.map((k) => cell(r[k])).join(";"))].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" }));
  link.download = `${name}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

const Table = ({ rows }) => (
  <details className="mt-2 text-xs text-neutral-500">
    <summary className="cursor-pointer">Voir en tableau</summary>
    <table className="mt-2 w-full">
      <tbody>{rows.map((r) => <tr key={r.label}><th className="text-left font-normal py-0.5">{r.label}</th><td className="text-right">{r.value}</td></tr>)}</tbody>
    </table>
  </details>
);

// Une seule série : pas de légende, la valeur est lisible au survol et dans le tableau.
const Columns = ({ title, rows }) => {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure className={`${card} p-4`}>
      <figcaption className="text-sm font-bold">{title}</figcaption>
      <p className="text-xs text-neutral-500">Maximum sur la période : {Math.max(...rows.map((r) => r.value))}</p>
      <div className="mt-3 flex h-32 items-end gap-0.5 border-b border-neutral-200">
        {rows.map((r) => (
          <div key={r.label} title={`${r.label} : ${r.value}`} className="flex h-full flex-1 items-end justify-center hover:bg-neutral-100">
            <div className="w-full max-w-5 rounded-t bg-emerald-600" style={{ height: `${(r.value / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-neutral-500"><span>{rows[0]?.label}</span><span>{rows.at(-1)?.label}</span></div>
      <Table rows={rows} />
    </figure>
  );
};

const Bars = ({ title, rows }) => {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure className={`${card} p-4`}>
      <figcaption className="text-sm font-bold">{title}</figcaption>
      {!rows.length && <p className="py-6 text-center text-sm text-neutral-500">Aucune donnée.</p>}
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li key={r.label} title={`${r.label} : ${r.value}`} className="grid grid-cols-[110px_1fr_auto] items-center gap-2 text-xs">
            <span className="truncate">{r.label}</span>
            <span className="h-3"><span className="block h-full rounded-r bg-emerald-600" style={{ width: `${(r.value / max) * 100}%` }} /></span>
            <strong>{r.value}</strong>
          </li>
        ))}
      </ul>
    </figure>
  );
};

export function Overview({ go }) {
  const query = useQuery(() => supabase.rpc("admin_overview"));
  return (
    <Loaded query={query}>
      {(o) => !o ? <Empty>Accès réservé à l'équipe.</Empty> : (
        <div className="space-y-4">
          <div className="anim-list grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[["Dossiers à vérifier", o.pending, FileText, "causes"], ["Messages à traiter", o.messages, Mail, "messages"], ["Signalements", o.reports, Flag, "reports"], ["Comptes", o.users, Users]].map(([label, value, icon, target]) => {
              const Icon = icon;
              return (
                <button key={label} type="button" disabled={!target} onClick={() => go(target)} className={`${card} p-4 text-left ${target ? "hover-lift" : ""}`}>
                  <Icon size={18} className="text-emerald-700" />
                  <span className="mt-2 block text-2xl font-bold">{value}</span>
                  <span className="text-xs text-neutral-500">{label}</span>
                </button>
              );
            })}
          </div>
          <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[["Collecté en USD", money(o.total_usd, "USD")], ["Collecté en CDF", money(o.total_cdf, "CDF")], ["Causes vérifiées", o.verified], ["Publications", o.posts]].map(([label, value]) => (
              <div key={label} className={`${card} p-4`}><dt className="text-xs text-neutral-500">{label}</dt><dd className="mt-1 text-lg font-bold">{value}</dd></div>
            ))}
          </dl>
          <div className="grid gap-4 xl:grid-cols-2">
            <Columns title="Inscriptions sur 14 jours" rows={o.signups || []} />
            <Bars title="Causes par catégorie" rows={o.categories || []} />
          </div>
        </div>
      )}
    </Loaded>
  );
}

const ROLE = { user: "Membre", verifier: "Vérificateur", admin: "Administrateur" };
const KYC = { pending: "Identité à vérifier", verified: "Identité vérifiée", rejected: "Identité refusée" };

export function UsersPanel({ uid }) {
  const query = useQuery(() => supabase.rpc("admin_users"));
  const [search, setSearch] = useState("");
  const update = async (user, changes) => {
    const next = { ...user, ...changes };
    if (changes.role && !window.confirm(`Donner le rôle « ${ROLE[next.role]} » à ${user.display_name} ?`)) return;
    try {
      await run(() => supabase.rpc("admin_set_user", { target: user.id, new_role: next.role, new_kyc: next.kyc_status, active: next.is_active }));
      toast.success("Compte mis à jour");
      await query.reload();
    } catch (error) {
      toast.error(explain(error));
    }
  };
  return (
    <Loaded query={query} empty="Aucun compte.">
      {(rows) => {
        const list = rows.filter((u) => `${u.display_name} ${u.handle} ${u.email} ${u.phone}`.toLowerCase().includes(search.trim().toLowerCase()));
        return (
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="flex-1"><Field label="Rechercher" icon={Search}><input type="search" className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nom, e-mail, téléphone" /></Field></div>
              <button type="button" className={`${ghost} self-end`} onClick={() => exportCsv("comptes", list)}><Download size={16} /> CSV</button>
            </div>
            {list.map((u) => (
              <article key={u.id} className={`${card} p-4 text-sm ${u.is_active ? "" : "opacity-60"}`}>
                <h2 className="flex items-center gap-1.5 font-bold">{u.display_name} {u.kyc_status === "verified" && <ShieldCheck size={15} className="text-emerald-600" />}</h2>
                <p className="text-neutral-500 break-words">@{u.handle} · {u.email} · {u.phone || "sans téléphone"} · {u.account_type === "organisation" ? "Organisation" : "Particulier"} · {day(u.created_at)}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <select className={input} aria-label="Rôle" value={u.role} disabled={u.id === uid} onChange={(e) => update(u, { role: e.target.value })}>{Object.entries(ROLE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                  <select className={input} aria-label="Identité" value={u.kyc_status} onChange={(e) => update(u, { kyc_status: e.target.value })}>{Object.entries(KYC).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                  <button type="button" className={ghost} disabled={u.id === uid} onClick={() => update(u, { is_active: !u.is_active })}>{u.is_active ? "Suspendre" : "Réactiver"}</button>
                </div>
              </article>
            ))}
          </div>
        );
      }}
    </Loaded>
  );
}

const STATE = { pending: "En attente", success: "Confirmé", failed: "Échoué" };

export function Donations() {
  const query = useQuery(() => supabase.rpc("admin_donations"));
  return (
    <Loaded query={query} empty="Aucun don pour le moment.">
      {(rows) => (
        <div className="space-y-3">
          <button type="button" className={ghost} onClick={() => exportCsv("dons", rows)}><Download size={16} /> Exporter en CSV</button>
          <ul className={`${card} divide-y divide-neutral-100`}>
            {rows.map((d) => (
              <li key={d.id} className="flex items-center gap-3 p-3 text-sm">
                <span className="flex-1 min-w-0">
                  <strong className="block truncate">{d.title}</strong>
                  <span className="text-xs text-neutral-500">{d.donor_name} · {d.donor_phone} · {day(d.created_at)}</span>
                </span>
                <span className="text-right"><strong className="block">{money(d.net_amount, d.currency)}</strong><span className="text-xs text-neutral-500">{STATE[d.status]}</span></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Loaded>
  );
}

export function Journal() {
  const query = useQuery(() => supabase.rpc("admin_journal"));
  return (
    <Loaded query={query} empty="Aucune action enregistrée.">
      {(rows) => (
        <ul className={`${card} divide-y divide-neutral-100`}>
          {rows.map((l) => (
            <li key={l.id} className="p-3 text-sm"><span className="block break-words">{l.action}</span><span className="text-xs text-neutral-500">@{l.actor} · {new Date(l.created_at).toLocaleString("fr-FR")}</span></li>
          ))}
        </ul>
      )}
    </Loaded>
  );
}

export function Preferences() {
  const query = useQuery(() => supabase.rpc("two_step_required"));
  const toggle = async (enabled) => {
    if (enabled && !window.confirm("Vérifiez d'abord que les e-mails de code arrivent bien. Activer pour tous les comptes ?")) return;
    try {
      await run(() => supabase.rpc("admin_set_two_step", { enabled }));
      toast.success(enabled ? "Vérification en deux étapes activée" : "Vérification en deux étapes désactivée");
      await query.reload();
    } catch (error) {
      toast.error(explain(error));
    }
  };
  return (
    <Loaded query={query}>
      {(enabled) => (
        <label className={`${card} flex items-start gap-4 p-5`}>
          <span className="flex-1">
            <strong className="block">Vérification en deux étapes</strong>
            <span className="text-sm text-neutral-500">Après le mot de passe, un code envoyé par e-mail est exigé. La base refuse les écritures et les messages privés sans ce code.</span>
          </span>
          <input type="checkbox" checked={!!enabled} onChange={(e) => toggle(e.target.checked)} className="h-6 w-6 accent-emerald-600" />
        </label>
      )}
    </Loaded>
  );
}
