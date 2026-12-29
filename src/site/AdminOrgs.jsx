// Dossiers d'organisation et agents chargés de les vérifier.
import { useState } from "react";
import { toast } from "react-toastify";
import { AlertTriangle, Plus, Search, UserCheck } from "lucide-react";
import { supabase } from "../lib/supabase";
import Sheet from "../social/Sheet";
import { explain, run, uploadFile, useQuery } from "./api";
import OrgFields from "./OrgFields";
import { CODES, dateTime, deadline, DOCS } from "./orgs";
import { button, card, Empty, Field, ghost, input, Loaded } from "./ui";

const STATUS = { pending: "En attente", incomplete: "Incomplets", verified: "Validées", rejected: "Refusées" };
const REFUSALS = ["ORG-21", "ORG-22", "ORG-23", "ORG-30", "ORG-40"];
const chip = (on) => `rounded-full px-3 py-1.5 text-xs font-bold ${on ? "bg-neutral-900 text-surface" : "border border-neutral-200 bg-surface"}`;

const act = async (query, done, reload) => {
  try {
    await run(query);
    toast.success(done);
    await reload?.();
    return true;
  } catch (error) {
    toast.error(explain(error));
    return false;
  }
};

const openProof = async (path) => {
  const tab = window.open("", "_blank");
  try {
    const data = await run(() => supabase.storage.from("proofs").createSignedUrl(path, 300));
    supabase.rpc("log_proof", { path }).then(() => {});
    tab.opener = null;
    tab.location = data.signedUrl;
  } catch (error) {
    tab.close();
    toast.error(explain(error));
  }
};

function Register({ uid, onClose, onDone }) {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const { owner_email, ...data } = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const docs = {};
      for (const [key] of DOCS) {
        const file = data[`doc_${key}`];
        delete data[`doc_${key}`];
        if (file.size) docs[key] = await uploadFile("proofs", uid, file);
      }
      await run(() => supabase.rpc("admin_org_register", { data: { ...data, docs }, owner_email }));
      toast.success("Organisation enregistrée");
      await onDone();
      onClose();
    } catch (error) {
      toast.error(explain(error));
      setBusy(false);
    }
  };
  return (
    <Sheet title="Enregistrer une organisation" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Nom officiel"><input name="legal_name" className={input} required maxLength={120} /></Field>
        <Field label="E-mail de son compte" hint="facultatif"><input type="email" name="owner_email" className={input} /></Field>
        <OrgFields />
        <Field label="Ville"><input name="city" className={input} required maxLength={80} /></Field>
        <Field label="Adresse"><input name="address" className={input} required maxLength={200} /></Field>
        {DOCS.map(([key, label]) => <Field key={key} label={label} hint="facultatif"><input type="file" name={`doc_${key}`} accept="application/pdf,image/*" className={input} /></Field>)}
        <button type="submit" disabled={busy} className={`${button} w-full`}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
      </form>
    </Sheet>
  );
}

export function Organisations({ uid, isAdmin, reload }) {
  const query = useQuery(() => supabase.rpc("admin_orgs"));
  const agents = useQuery(() => supabase.rpc("admin_agents"));
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const refresh = async () => {
    await query.reload();
    reload();
  };
  const review = (org, code) => {
    let note = null;
    if (code !== "ORG-00") note = window.prompt(`${CODES[code]} : précisez au demandeur ce qu'il doit corriger.`);
    else if (!window.confirm(`Confirmez-vous avoir contrôlé les numéros et les documents de « ${org.legal_name} » ?`)) return;
    if (code !== "ORG-00" && note === null) return;
    act(() => supabase.rpc("admin_org_review", { org: org.id, code, note }), "Dossier mis à jour", refresh);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(STATUS).map(([key, label]) => <button key={key} type="button" aria-pressed={status === key} onClick={() => setStatus(key)} className={chip(status === key)}>{label}</button>)}
        {isAdmin && <button type="button" className={`${button} ml-auto`} onClick={() => setAdding(true)}><Plus size={16} /> Enregistrer</button>}
      </div>
      <label className="relative block">
        <Search size={16} className="absolute left-3.5 top-3 text-neutral-400" />
        <input type="search" className={`${input} pl-10`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nom, RCCM, ID-NAT, référence" aria-label="Rechercher une organisation" />
      </label>
      <Loaded query={query}>
        {(rows) => {
          const q = search.trim().toLowerCase();
          const list = (rows || []).filter((o) => o.status === status && `${o.legal_name} ${o.rccm} ${o.id_nat} ${o.reference}`.toLowerCase().includes(q));
          if (!list.length) return <Empty>Aucune organisation dans cette liste.</Empty>;
          return list.map((o) => {
            const late = o.status === "pending" && deadline(o) < new Date();
            return (
              <article key={o.id} className={`${card} space-y-2 p-4 text-sm`}>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="text-base font-bold">{o.legal_name}</h2>
                  <span className="font-mono text-xs text-neutral-500">{o.reference} · {o.return_code}</span>
                  {o.status === "pending" && deadline(o) && <span className={`text-xs font-bold ${late ? "text-red-600" : "text-amber-600"}`}>{late ? "En retard depuis le" : "Avant le"} {dateTime(deadline(o))}</span>}
                </div>
                <dl className="grid gap-x-4 gap-y-1 text-neutral-600 sm:grid-cols-2">
                  {[["ID-NAT", o.id_nat], ["RCCM", o.rccm], ["N° impôt", o.tax_number], ["Lieu", [o.address, o.city, o.province, o.postal_code].filter(Boolean).join(", ")], ["Contact", [o.email, o.phone].filter(Boolean).join(" · ") || "aucun compte rattaché"], ["Agent", o.agent || "non affecté"]].map(([label, value]) => (
                    <div key={label} className="break-words"><dt className="inline font-semibold">{label} : </dt><dd className="inline">{value || "—"}</dd></div>
                  ))}
                </dl>
                {o.duplicates > 0 && <p className="flex items-center gap-2 rounded-xl bg-red-500/10 p-2 text-xs text-red-600"><AlertTriangle size={15} /> Même RCCM ou ID-NAT sur {o.duplicates} autre(s) dossier(s).</p>}
                {o.note && <p className="text-neutral-500">Note : {o.note}</p>}
                <div className="flex flex-wrap gap-2">
                  {DOCS.map(([key, label]) => <button key={key} type="button" className={ghost} disabled={!o.docs?.[key]} onClick={() => openProof(o.docs[key])}>{label}</button>)}
                </div>
                <div className="flex flex-wrap gap-2 border-t border-neutral-100 pt-2">
                  {isAdmin && (
                    <select className={`${input} sm:w-56`} aria-label="Agent affecté" value={o.agent_id || ""} onChange={(e) => act(() => supabase.rpc("admin_org_assign", { org: o.id, agent: e.target.value || null }), "Agent affecté", refresh)}>
                      <option value="">Aucun agent</option>
                      {(agents.data || []).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                  )}
                  <button type="button" className={button} onClick={() => review(o, "ORG-00")}><UserCheck size={16} /> Valider</button>
                  <select className={`${input} sm:w-56`} aria-label="Refuser avec un motif" value="" onChange={(e) => review(o, e.target.value)}>
                    <option value="">Refuser…</option>
                    {REFUSALS.map((code) => <option key={code} value={code}>{code} · {CODES[code]}</option>)}
                  </select>
                </div>
              </article>
            );
          });
        }}
      </Loaded>
      {adding && <Register uid={uid} onClose={() => setAdding(false)} onDone={refresh} />}
    </div>
  );
}

export function Agents({ uid, go }) {
  const query = useQuery(() => supabase.rpc("admin_agents"));
  const users = useQuery(() => supabase.rpc("admin_users"));
  const promote = async (e) => {
    const user = users.data.find((u) => u.id === e.target.value);
    if (!user || !window.confirm(`Ajouter ${user.display_name} comme agent vérificateur ?`)) return;
    await act(() => supabase.rpc("admin_set_user", { target: user.id, new_role: "verifier", new_kyc: user.kyc_status, active: user.is_active }), "Agent ajouté", query.reload);
    users.reload();
  };
  return (
    <div className="space-y-3">
      <div className={`${card} space-y-2 p-4`}>
        <Field label="Ajouter un agent" hint="le compte doit déjà exister">
          <select className={input} value="" onChange={promote}>
            <option value="">Choisir un membre…</option>
            {(users.data || []).filter((u) => u.role === "user" && u.account_type !== "organisation").map((u) => <option key={u.id} value={u.id}>{u.display_name} · {u.email}</option>)}
          </select>
        </Field>
        <p className="text-xs text-neutral-500">Pour retirer un agent ou changer son rôle, ouvrez <button type="button" className="font-bold text-emerald-700" onClick={() => go("users")}>Comptes</button>.</p>
      </div>
      <Loaded query={query}>
        {(rows) => (rows || []).map((a) => (
          <article key={a.id} className={`${card} flex flex-wrap items-center gap-3 p-4 text-sm ${a.active ? "" : "opacity-60"}`}>
            <span className="min-w-0 flex-1">
              <strong className="block">{a.name}{a.id === uid && " (vous)"}</strong>
              <span className="break-words text-xs text-neutral-500">{a.email} · {a.role === "admin" ? "Administrateur" : "Vérificateur"}{a.active ? "" : " · suspendu"}</span>
            </span>
            <span className="text-center"><strong className="block text-lg">{a.open}</strong><span className="text-xs text-neutral-500">en cours</span></span>
            <span className="text-center"><strong className="block text-lg">{a.done}</strong><span className="text-xs text-neutral-500">traités</span></span>
          </article>
        ))}
      </Loaded>
    </div>
  );
}
