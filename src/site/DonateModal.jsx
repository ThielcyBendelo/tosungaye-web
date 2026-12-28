import { useEffect, useState } from "react";
import { Banknote, Phone, ShieldCheck, User, X } from "lucide-react";
import { calculateTransactionFees } from "../lib/fees";
import { money, startDonation } from "./api";
import { button, Field, input } from "./ui";

export default function DonateModal({ campaign, onClose }) {
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fees = Number(amount) > 0 ? calculateTransactionFees(Number(amount), campaign.currency) : null;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { paymentUrl } = await startDonation({ campaignId: campaign.id, netAmount: Number(amount), currency: campaign.currency, donorName: name, donorPhone: phone });
      window.location.assign(paymentUrl);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="anim-overlay fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Soutenir la cause" className="anim-sheet w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-surface p-5 space-y-3 text-neutral-900">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h2 className="text-lg font-bold">Soutenir la cause</h2>
            <p className="text-sm text-neutral-500">{campaign.title}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Fermer" className="p-1"><X size={20} /></button>
        </div>
        {!campaign.verified && <p className="text-sm text-amber-700">Cette cause n'est pas encore vérifiée.</p>}
        <div className="grid grid-cols-4 gap-2">
          {(campaign.currency === "USD" ? [5, 10, 25, 50] : [5000, 10000, 25000, 50000]).map((v) => (
            <button key={v} type="button" aria-pressed={Number(amount) === v} onClick={() => setAmount(String(v))} className={`rounded-xl border py-2 text-sm font-bold ${Number(amount) === v ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-neutral-200"}`}>{v.toLocaleString("fr-FR")}</button>
          ))}
        </div>
        <Field label={`Montant de votre don (${campaign.currency})`} icon={Banknote}>
          <input className={input} type="number" inputMode="decimal" min={campaign.currency === "USD" ? 1 : 500} step={campaign.currency === "USD" ? "0.01" : "1"} required value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Field label="Votre nom (facultatif)" icon={User}><input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></Field>
        <Field label="Téléphone Mobile Money" icon={Phone}><input className={input} type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+243…" autoComplete="tel" /></Field>
        {fees && (
          <dl className="rounded-xl bg-neutral-50 p-3 text-sm space-y-1">
            {[["Pour le bénéficiaire", fees.netDonation], ["Frais de la plateforme (5 %)", fees.platformFee], ["Frais opérateur (3,5 %)", fees.operatorFee]].map(([label, value]) => (
              <div key={label} className="flex justify-between text-neutral-600"><dt>{label}</dt><dd>{money(value, campaign.currency)}</dd></div>
            ))}
            <div className="flex justify-between font-bold pt-1 border-t border-neutral-200"><dt>Total à payer</dt><dd>{money(fees.totalToPay, campaign.currency)}</dd></div>
          </dl>
        )}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" className={`${button} w-full`} disabled={busy || !campaign.verified}><ShieldCheck size={16} /> {busy ? "Ouverture du paiement…" : "Payer en toute sécurité"}</button>
        <p className="text-[11px] text-center text-neutral-500">Vous serez redirigé vers CinetPay (Mobile Money ou carte). Le don n'est compté qu'après confirmation.</p>
      </form>
    </div>
  );
}
