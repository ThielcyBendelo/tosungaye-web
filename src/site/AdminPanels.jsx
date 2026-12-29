// Panneaux d'administration : comptes, dons, journal et réglages.
import { useState } from "react";
import { toast } from "react-toastify";
import { Download, Search, ShieldCheck } from "lucide-react";
import { supabase } from "../lib/supabase";
import { day, explain, money, run, useQuery } from "./api";
import { exportCsv } from "./csv";
import { card, Empty, Field, ghost, input, Loaded } from "./ui";

const ROLE = { user: "Membre", verifier: "Vérificateur", admin: "Administrateur" };
const KYC = { pending: "Identité à vérifier", verified: "Identité vérifiée", rejected: "Identité refusée" };

export function UsersPanel({ uid }) {
  const query = useQuery(() => supabase.rpc("admin_users"));
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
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
        const list = rows.filter((u) => (!role || (role === "suspended" ? !u.is_active : u.role === role)) && `${u.display_name} ${u.handle} ${u.email} ${u.phone}`.toLowerCase().includes(search.trim().toLowerCase()));
        return (
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="flex-1"><Field label="Rechercher" icon={Search}><input type="search" className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nom, e-mail, téléphone" /></Field></div>
              <button type="button" className={`${ghost} self-end`} onClick={() => exportCsv("comptes", list)}><Download size={16} /> CSV</button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[["", "Tous"], ...Object.entries(ROLE), ["suspended", "Suspendus"]].map(([key, label]) => (
                <button key={key} type="button" aria-pressed={role === key} onClick={() => setRole(key)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${role === key ? "bg-neutral-900 text-surface" : "border border-neutral-200 bg-surface"}`}>{label}</button>
              ))}
              <span className="ml-auto text-xs text-neutral-500">{list.length} compte(s)</span>
            </div>
            {!list.length && <Empty>Aucun compte ne correspond.</Empty>}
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
  const [status, setStatus] = useState("");
  return (
    <Loaded query={query} empty="Aucun don pour le moment.">
      {(all) => {
        const rows = all.filter((d) => !status || d.status === status);
        return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {[["", "Tous"], ...Object.entries(STATE)].map(([key, label]) => (
              <button key={key} type="button" aria-pressed={status === key} onClick={() => setStatus(key)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${status === key ? "bg-neutral-900 text-surface" : "border border-neutral-200 bg-surface"}`}>{label}</button>
            ))}
            <button type="button" className={`${ghost} ml-auto`} onClick={() => exportCsv("dons", rows)}><Download size={16} /> CSV</button>
          </div>
          {!rows.length && <Empty>Aucun don dans cette liste.</Empty>}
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
        );
      }}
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
