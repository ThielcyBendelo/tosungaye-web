import { useEffect, useState } from "react";
import { Banknote, CheckCircle2, Phone, ShieldCheck, Smartphone, User, X, XCircle } from "lucide-react";
import { calculateTransactionFees } from "../lib/fees";
import { donationStatus, money, startDonation } from "./api";
import { button, Field, ghost, input } from "./ui";

// Logos officiels déposés dans src/assets/operateurs (voir LISEZ-MOI.txt).
const LOGOS = Object.fromEntries(
  Object.entries(import.meta.glob("../assets/operateurs/*.{png,svg,jpg,jpeg,webp}", { eager: true, query: "?url", import: "default" }))
    .map(([path, url]) => [path.split("/").pop().split(".")[0], url])
);
// Préfixes habituels en RDC : ils ne font que présélectionner l'opérateur.
const OPERATORS = [
  ["mpesa", "M-Pesa", "Vodacom", ["81", "82", "83"], "bg-red-600"],
  ["orange", "Orange Money", "Orange", ["80", "84", "85", "89"], "bg-orange-500"],
  ["airtel", "Airtel Money", "Airtel", ["97", "98", "99"], "bg-red-500"],
  ["afrimoney", "Afrimoney", "Africell", ["90", "91"], "bg-purple-600"],
];
const WAIT_LIMIT = 5 * 60 * 1000;

const guess = (phone) => {
  const local = phone.replace(/\D/g, "").replace(/^(00)?243/, "").replace(/^0/, "");
  return OPERATORS.find(([, , , prefixes]) => prefixes.includes(local.slice(0, 2)))?.[0] || "";
};

function Result({ icon, tone, title, children }) {
  const Icon = icon;
  return (
    <div role="status" className="anim-page py-4 text-center">
      <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${tone}`}><Icon size={32} /></span>
      <h3 className="mt-3 font-bold">{title}</h3>
      <div className="mt-1 space-y-3 text-sm text-neutral-600">{children}</div>
    </div>
  );
}

export default function DonateModal({ campaign, onClose }) {
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [chosen, setChosen] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [payment, setPayment] = useState(null); // { reference, total }
  const [status, setStatus] = useState("pending"); // pending | success | failed | timeout
  const operator = chosen || guess(phone);
  const fees = Number(amount) > 0 ? calculateTransactionFees(Number(amount), campaign.currency) : null;
  const operatorName = OPERATORS.find(([key]) => key === operator)?.[1];

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Suit la demande jusqu'à la réponse de l'opérateur.
  useEffect(() => {
    if (!payment || status !== "pending") return undefined;
    const started = Date.now();
    let timer;
    let stopped = false;
    const check = async () => {
      const next = await donationStatus(payment.reference).catch(() => "pending");
      if (stopped) return;
      if (next !== "pending") setStatus(next);
      else if (Date.now() - started > WAIT_LIMIT) setStatus("timeout");
      else timer = setTimeout(check, 5000);
    };
    timer = setTimeout(check, 5000);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [payment, status]);

  const submit = async (e) => {
    e.preventDefault();
    if (!operator) return setError("Choisissez votre opérateur.");
    setBusy(true);
    setError("");
    try {
      const { reference, breakdown } = await startDonation({ campaignId: campaign.id, netAmount: Number(amount), currency: campaign.currency, donorName: name, donorPhone: phone, operator });
      setStatus("pending");
      setPayment({ reference, total: breakdown.totalToPay });
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <div className="anim-overlay fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Soutenir la cause" className="anim-sheet w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-surface p-5 space-y-3 text-neutral-900">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h2 className="text-lg font-bold">Soutenir la cause</h2>
            <p className="text-sm text-neutral-500">{campaign.title}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Fermer" className="p-1"><X size={20} /></button>
        </div>

        {payment ? (
          status === "success" ? (
            <Result icon={CheckCircle2} tone="bg-emerald-50 text-emerald-700" title="Don confirmé. Merci !">
              <p>{money(payment.total, campaign.currency)} payés avec {operatorName}.</p>
              <button type="button" className={`${button} w-full`} onClick={onClose}>Terminer</button>
            </Result>
          ) : status === "failed" ? (
            <Result icon={XCircle} tone="bg-red-500/10 text-red-600" title="Paiement non abouti">
              <p>La demande a été refusée ou annulée. Vérifiez votre solde avant de réessayer.</p>
              <button type="button" className={`${button} w-full`} onClick={() => setPayment(null)}>Réessayer</button>
            </Result>
          ) : (
            <Result icon={Smartphone} tone="bg-emerald-50 text-emerald-700" title={status === "timeout" ? "Toujours en attente" : "Confirmez sur votre téléphone"}>
              <p>{status === "timeout"
                ? "Nous n'avons pas encore de réponse. Ne payez pas une deuxième fois : le don sera compté dès sa confirmation."
                : `Saisissez votre code PIN ${operatorName} pour valider ${money(payment.total, campaign.currency)}.`}</p>
              {status === "pending" && <span aria-hidden="true" className="mx-auto block h-8 w-8 animate-spin rounded-full border-[3px] border-neutral-200 border-t-emerald-600" />}
              <p className="text-[11px] break-all">Référence : {payment.reference}</p>
              <button type="button" className={`${ghost} w-full`} onClick={onClose}>Fermer</button>
            </Result>
          )
        ) : (
          <form onSubmit={submit} className="space-y-3">
            {!campaign.verified && <p className="text-sm text-amber-700">Cette cause n'est pas encore vérifiée.</p>}
            <div className="grid grid-cols-4 gap-2">
              {(campaign.currency === "USD" ? [5, 10, 25, 50] : [5000, 10000, 25000, 50000]).map((v) => (
                <button key={v} type="button" aria-pressed={Number(amount) === v} onClick={() => setAmount(String(v))} className={`rounded-xl border py-2 text-sm font-bold ${Number(amount) === v ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-neutral-200"}`}>{v.toLocaleString("fr-FR")}</button>
              ))}
            </div>
            <Field label={`Montant de votre don (${campaign.currency})`} icon={Banknote}>
              <input className={input} type="number" inputMode="decimal" min={campaign.currency === "USD" ? 1 : 500} step={campaign.currency === "USD" ? "0.01" : "1"} required value={amount} onChange={(e) => setAmount(e.target.value)} />
            </Field>
            <fieldset>
              <legend className="mb-1 text-xs font-semibold text-neutral-700">Votre opérateur</legend>
              <div className="grid grid-cols-2 gap-2">
                {OPERATORS.map(([key, label, company, , dot]) => (
                  <button key={key} type="button" aria-pressed={operator === key} onClick={() => setChosen(key)} className={`relative flex h-16 items-center justify-center gap-2 rounded-2xl border-2 px-2 transition-all ${operator === key ? "border-emerald-600 ring-2 ring-emerald-100" : "border-neutral-200 hover:border-neutral-400"}`}>
                    {LOGOS[key] ? (
                      <span className="flex h-11 w-full items-center justify-center rounded-lg bg-[#fff] p-1"><img src={LOGOS[key]} alt={label} className="max-h-full max-w-full object-contain" /></span>
                    ) : (
                      <>
                        <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ${dot}`} />
                        <span className="text-left leading-tight"><strong className="block text-sm">{label}</strong><span className="text-[11px] text-neutral-500">{company}</span></span>
                      </>
                    )}
                    {operator === key && <CheckCircle2 size={16} className="absolute -right-1.5 -top-1.5 rounded-full bg-surface text-emerald-600" />}
                  </button>
                ))}
              </div>
            </fieldset>
            <Field label="Téléphone Mobile Money" icon={Phone}><input className={input} type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0810000000 ou +243…" autoComplete="tel" /></Field>
            <Field label="Votre nom (facultatif)" icon={User}><input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></Field>
            {fees && (
              <dl className="rounded-xl bg-neutral-50 p-3 text-sm space-y-1">
                {[["Pour le bénéficiaire", fees.netDonation], ["Frais de la plateforme (5 %)", fees.platformFee], ["Frais opérateur (3,5 %)", fees.operatorFee]].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-neutral-600"><dt>{label}</dt><dd>{money(value, campaign.currency)}</dd></div>
                ))}
                <div className="flex justify-between font-bold pt-1 border-t border-neutral-200"><dt>Total à payer</dt><dd>{money(fees.totalToPay, campaign.currency)}</dd></div>
              </dl>
            )}
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <button type="submit" className={`${button} w-full`} disabled={busy || !campaign.verified}><ShieldCheck size={16} /> {busy ? "Envoi de la demande…" : fees ? `Payer ${money(fees.totalToPay, campaign.currency)}` : "Payer"}</button>
            <p className="text-[11px] text-center text-neutral-500">Vous validez avec votre code PIN sur votre téléphone. Ne le saisissez jamais ici. Le don n'est compté qu'après confirmation.</p>
          </form>
        )}
      </div>
    </div>
  );
}
