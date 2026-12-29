// Finances (encaissements, frais, reversements) et statistiques.
import { useState } from "react";
import { toast } from "react-toastify";
import { Download } from "lucide-react";
import { supabase } from "../lib/supabase";
import { day, explain, money, run, useQuery } from "./api";
import { Bars } from "./charts";
import { exportCsv } from "./csv";
import { button, card, Empty, Field, ghost, input, Loaded } from "./ui";

export function Finance() {
  const query = useQuery(() => supabase.rpc("admin_finance"));
  const [busy, setBusy] = useState(false);
  const act = async (action, done) => {
    setBusy(true);
    try {
      await run(action);
      toast.success(done);
      await query.reload();
      return true;
    } catch (error) {
      toast.error(explain(error));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const add = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { campaign, amount, method, reference, note } = Object.fromEntries(new FormData(form));
    if (await act(() => supabase.rpc("admin_payout_add", { campaign, amount: Number(amount), method, reference, note }), "Reversement saisi")) form.reset();
  };

  return (
    <Loaded query={query}>
      {(data) => {
        const open = (data?.causes || []).filter((c) => c.collected > c.paid_out);
        return (
          <div className="space-y-4">
            {!data?.totals.length && <Empty>Aucun don confirmé pour le moment.</Empty>}
            {data?.totals.map((t) => (
              <div key={t.currency} className="grid grid-cols-3 gap-2">
                {[["Pour les causes", t.net], ["Frais", t.fees], ["Encaissé", t.paid]].map(([label, value]) => (
                  <div key={label} className={`${card} p-3`}><span className="block text-xs text-neutral-500">{label}</span><strong className="text-sm sm:text-lg">{money(value, t.currency)}</strong></div>
                ))}
              </div>
            ))}
            {data?.operators.length > 0 && <Bars title="Encaissé par opérateur" rows={data.operators} />}

            <section className={`${card} space-y-3 p-4`}>
              <h2 className="font-bold">Nouveau reversement</h2>
              <p className="text-xs text-neutral-500">Ceci enregistre un virement que vous avez fait vous-même. Un second administrateur doit le valider.</p>
              {open.length ? (
                <form onSubmit={add} className="grid gap-3 sm:grid-cols-2">
                  <Field label="Cause">
                    <select name="campaign" className={input} required>
                      {open.map((c) => <option key={c.id} value={c.id}>{c.title} · reste {money(c.collected - c.paid_out, c.currency)}</option>)}
                    </select>
                  </Field>
                  <Field label="Montant"><input name="amount" type="number" min="0.01" step="0.01" className={input} required /></Field>
                  <Field label="Moyen"><input name="method" className={input} required maxLength={40} placeholder="M-Pesa, banque…" /></Field>
                  <Field label="Référence de la transaction"><input name="reference" className={input} required minLength={3} maxLength={80} /></Field>
                  <Field label="Note" hint="facultative"><input name="note" className={input} maxLength={300} /></Field>
                  <button type="submit" disabled={busy} className={`${button} self-end`}>Enregistrer</button>
                </form>
              ) : <p className="text-sm text-neutral-500">Aucune cause n'a de solde à reverser.</p>}
            </section>

            <div className="flex items-center justify-between">
              <h2 className="font-bold">Reversements</h2>
              <button type="button" className={ghost} disabled={!data?.payouts.length} onClick={() => exportCsv("reversements", data.payouts)}><Download size={16} /> CSV</button>
            </div>
            {!data?.payouts.length && <Empty>Aucun reversement enregistré.</Empty>}
            {data?.payouts.map((p) => (
              <article key={p.id} className={`${card} flex flex-wrap items-center gap-3 p-4 text-sm`}>
                <span className="min-w-0 flex-1">
                  <strong className="block">{money(p.amount, p.currency)} · {p.title}</strong>
                  <span className="break-words text-xs text-neutral-500">{p.method} · {p.reference} · {day(p.created_at)} · saisi par {p.recorded_by}{p.note ? ` · ${p.note}` : ""}</span>
                </span>
                {p.approved_at ? <span className="text-xs font-bold text-emerald-700">Validé par {p.approved_by}</span>
                  : p.mine ? <span className="text-xs font-bold text-amber-600">En attente d'un second administrateur</span>
                  : <button type="button" disabled={busy} className={button} onClick={() => window.confirm("Avez-vous vérifié la preuve de ce virement ?") && act(() => supabase.rpc("admin_payout_approve", { payout: p.id }), "Reversement validé")}>Valider</button>}
              </article>
            ))}
          </div>
        );
      }}
    </Loaded>
  );
}

export function Analytics() {
  const query = useQuery(() => supabase.rpc("admin_analytics"));
  return (
    <Loaded query={query}>
      {(data) => (data ? (
        <div className="grid gap-3 lg:grid-cols-2">
          <Bars title="Activité" rows={data.activity} />
          <Bars title="Types de comptes" rows={data.accounts} />
          <Bars title="Causes" rows={data.causes} />
          <Bars title="Dons" rows={data.donations} />
          <Bars title="Principales villes" rows={data.cities} />
        </div>
      ) : <Empty>Réservé aux administrateurs.</Empty>)}
    </Loaded>
  );
}
