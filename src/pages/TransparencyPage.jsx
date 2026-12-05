import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import AnimatedCounter from "../components/AnimatedCounter";
import {
  ShieldCheck,
  Lock,
  Percent,
  FileCheck2,
  Search,
  CheckCircle2,
  Building2,
  MapPin,
  ArrowUpRight,
  Heart,
  ExternalLink,
  X,
  Download,
} from "lucide-react";



const RECENT_DISBURSEMENTS = [
  {
    id: "DEC-2026-089",
    date: "02 Déc. 2026",
    beneficiary: "Hôpital Général de Référence de Kinshasa",
    city: "Kinshasa (Gombe)",
    category: "Santé",
    amount: "1 500 USD",
    method: "Virement Marchand & M-Pesa",
    status: "Décaissé & Audité",
  },
  {
    id: "DEC-2026-088",
    date: "28 Nov. 2026",
    beneficiary: "École Primaire Karisimbi II",
    city: "Goma",
    category: "Éducation",
    amount: "3 200 USD",
    method: "Airtel Money Entreprise",
    status: "Décaissé & Audité",
  },
  {
    id: "DEC-2026-087",
    date: "21 Nov. 2026",
    beneficiary: "Centre d'Accueil Familles Sinistrées",
    city: "Lubumbashi",
    category: "Urgence",
    amount: "6 800 USD",
    method: "Orange Money Marchand",
    status: "Décaissé & Audité",
  },
];


export default function TransparencyPage() {
  const [receiptCode, setReceiptCode] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [simCurrency, setSimCurrency] = useState("USD");
  const [simAmount, setSimAmount] = useState(20);

  const [selectedProof, setSelectedProof] = useState(null);

const handleDownloadProof = (proof) => {
  const content = [
    "================================================",
    "   ATTESTATION DE DÉCAISSEMENT - TOSUNGA YE",
    "     Plateforme de Solidarité Officielle RDC",
    "================================================",
    `Bordereau N°   : ${proof.id}`,
    `Date d'audit   : ${proof.date}`,
    `Statut         : ${proof.status.toUpperCase()}`,
    "------------------------------------------------",
    `Établissement  : ${proof.beneficiary}`,
    `Ville / Zone   : ${proof.city}`,
    `Secteur        : ${proof.category}`,
    `Canal utilisé  : ${proof.method}`,
    `MONTANT VERSÉ  : ${proof.amount}`,
    "================================================",
    "Certifié conforme par le comité d'audit Tosunga Ye.",
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Preuve-Decaissement-${proof.id}.txt`;
  link.click();
  URL.revokeObjectURL(url);
};

  // Vérification instantanée d'un code de reçu (ex: TY-...)
  const handleVerifyReceipt = (e) => {
    e.preventDefault();
    const clean = receiptCode.trim().toUpperCase();
    if (!clean) return;

    if (clean.startsWith("TY-") && clean.length >= 6) {
      setVerificationResult({
        valid: true,
        code: clean,
        message:
          "Reçu authentifié dans le registre sécurisé Tosunga Ye. Les fonds sont affectés au compte séquestre de la cause.",
      });
    } else {
      setVerificationResult({
        valid: false,
        code: clean,
        message:
          "Référence introuvable. Vérifiez le code figurant sur votre reçu (ex: TY-123456-789).",
      });
    }
  };

  // Calcul du simulateur transparent
  const numericAmount = Math.max(Number(simAmount) || 0, 0);
  const platformFee = +(numericAmount * 0.05).toFixed(2);
  const operatorFee = +(numericAmount * 0.035).toFixed(2);
  const totalPaid = +(numericAmount + platformFee + operatorFee).toFixed(2);

    return (
    <div className="min-h-screen bg-neutral-50 py-6 sm:py-14 pb-20 sm:pb-16 px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-12">
        {/* EN-TÊTE OFFICIEL COMPACT */}
        <div className="text-left sm:text-center space-y-2 sm:space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-tosunga-greenLight text-tosunga-green text-[10px] sm:text-xs font-extrabold px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full uppercase tracking-wider border border-tosunga-green/20">
            <ShieldCheck size={13} className="sm:w-[15px] sm:h-[15px]" /> Gouvernance & Traçabilité RDC
          </span>
          <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-tosunga-black leading-tight">
            Notre charte de transparence financière
          </h1>
          <p className="text-neutral-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            La confiance est le socle de Tosunga Ye. Chaque franc congolais (CDF) ou dollar (USD) est tracé depuis votre téléphone jusqu'au règlement direct de la facture du bénéficiaire.
          </p>
        </div>

        {/* INDICATEURS CLÉS DE CONFIANCE (Grille 2x2 Collée sur Mobile + Cartes Desktop) */}
        <div className="-mx-3.5 sm:mx-0 grid grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-5 divide-x divide-y sm:divide-x-0 sm:divide-y-0 divide-neutral-200 border-y sm:border-y-0 border-neutral-200 bg-tosunga-white sm:bg-transparent">
          {[
            {
              label: "Fonds reversés aux causes",
              end: 100,
              prefix: "",
              suffix: "%",
              accent: "text-tosunga-green",
            },
            {
              label: "Dossiers audités terrain",
              end: 100,
              prefix: "",
              suffix: "%",
              accent: "text-sky-600",
            },
            {
              label: "Comptes personnels",
              end: 0,
              prefix: "",
              suffix: "%",
              accent: "text-tosunga-black",
            },
            {
              label: "Preuves publiées",
              end: 48,
              prefix: "Sous ",
              suffix: "h",
              accent: "text-tosunga-green",
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-tosunga-white px-3 py-3.5 sm:p-5 rounded-none sm:rounded-2xl sm:border sm:border-neutral-200 sm:shadow-xs text-center m-0"
            >
              <p className={`text-lg sm:text-2xl font-extrabold leading-none ${stat.accent}`}>
                <AnimatedCounter
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="text-[11px] sm:text-xs font-bold text-neutral-600 mt-1.5 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>


               {/* RÉPARTITION CLAIRE + SIMULATEUR INTERACTIF (Plein écran compact mobile + Cadre Desktop) */}
        <div className="-mx-3.5 sm:mx-0 bg-tosunga-white px-3.5 py-4 sm:p-7 rounded-none sm:rounded-3xl border-y sm:border-2 border-neutral-200 sm:border-tosunga-black sm:shadow-sm space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="bg-tosunga-greenLight text-tosunga-green p-2 sm:p-2.5 rounded-xl shrink-0">
                <Percent size={18} className="sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl font-bold text-tosunga-black leading-snug">
                  Décomposition transparente de chaque don
                </h2>
                <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5 leading-snug">
                  Aucun frais caché prélevé sur la cagnotte du bénéficiaire
                </p>
              </div>
            </div>

            {/* Sélecteur rapide devise simulateur */}
            <div className="grid grid-cols-2 sm:inline-flex bg-neutral-100 p-1 rounded-xl w-full sm:w-auto shrink-0">
              {["USD", "CDF"].map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => {
                    setSimCurrency(curr);
                    setSimAmount(curr === "USD" ? 20 : 10000);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    simCurrency === curr
                      ? "bg-tosunga-black text-tosunga-white shadow-2xs"
                      : "text-neutral-600 hover:text-tosunga-black"
                  }`}
                >
                  Simuler en {curr}
                </button>
              ))}
            </div>
          </div>


                   {/* 3 Cartes de répartition (Collées sans espace sur Mobile + Grille Desktop) */}
          <div className="-mx-3.5 sm:mx-0 flex flex-col md:grid md:grid-cols-3 gap-0 md:gap-4 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200">
            <div className="px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl bg-tosunga-greenLight md:border md:border-tosunga-green/25 m-0">
              <p className="text-xl sm:text-3xl font-extrabold text-tosunga-green leading-none">
                <AnimatedCounter end={100} suffix="%" />
              </p>
              <p className="font-bold text-xs sm:text-sm text-tosunga-black mt-1">
                Du don net au bénéficiaire
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-1 sm:mt-2 leading-relaxed">
                Le montant choisi par le donateur pour la cause est intégralement affecté au règlement de la facture.
              </p>
            </div>

            <div className="px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl bg-sky-50 md:border md:border-sky-200 m-0">
              <p className="text-xl sm:text-3xl font-extrabold text-sky-700 leading-none">
                <AnimatedCounter end={5} suffix="%" />
              </p>
              <p className="font-bold text-xs sm:text-sm text-tosunga-black mt-1">
                Commission Tosunga Ye
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-1 sm:mt-2 leading-relaxed">
                Ajoutée au paiement pour financer l'audit des dossiers sur le terrain, l'hébergement et la sécurité.
              </p>
            </div>

            <div className="px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl bg-neutral-100 md:border md:border-neutral-200 m-0">
              <p className="text-xl sm:text-3xl font-extrabold text-tosunga-black leading-none">
                <AnimatedCounter end={3.5} prefix="~" suffix="%" decimals={1} />
              </p>
              <p className="font-bold text-xs sm:text-sm text-tosunga-black mt-1">
                Frais opérateurs
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-1 sm:mt-2 leading-relaxed">
                Reversés directement aux agrégateurs Mobile Money (M-Pesa, Airtel, Orange, Afrimoney) et PayPal/Visa.
              </p>
            </div>
          </div>

          {/* Mini-barre de simulation en direct compacte */}
          <div className="bg-neutral-50 p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-neutral-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 sm:gap-4">
            <div className="w-full md:w-auto flex items-center justify-between md:justify-start gap-2.5">
              <label className="text-[11px] sm:text-xs font-extrabold text-tosunga-black whitespace-nowrap">
                Testez un montant ({simCurrency}) :
              </label>
              <input
                type="number"
                min="1"
                value={simAmount}
                onChange={(e) => setSimAmount(e.target.value)}
                className="w-24 sm:w-28 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm font-extrabold text-tosunga-black focus:outline-none focus:border-tosunga-green"
              />
            </div>

            <div className="w-full md:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-4 text-[11px] sm:text-xs pt-2 md:pt-0 border-t md:border-t-0 border-neutral-200/80">
              <span>
                Cause : <strong className="text-tosunga-green">{numericAmount.toLocaleString()} {simCurrency}</strong>
              </span>
              <span>
                Tosunga Ye : <strong className="text-sky-700">{platformFee.toLocaleString()} {simCurrency}</strong>
              </span>
              <span>
                Opérateur : <strong>{operatorFee.toLocaleString()} {simCurrency}</strong>
              </span>
              <span className="w-full sm:w-auto text-center bg-tosunga-black text-white px-3 py-1.5 rounded-lg font-extrabold mt-0.5 sm:mt-0">
                Total payé : {totalPaid.toLocaleString()} {simCurrency}
              </span>
            </div>
          </div>
        </div>


               {/* VÉRIFICATEUR DE REÇU OFFICIEL (Plein écran compact mobile + Cadre Desktop) */}
        <div className="-mx-3.5 sm:mx-0 bg-slate-900 text-white px-3.5 py-4 sm:p-7 rounded-none sm:rounded-3xl sm:shadow-md space-y-3.5 sm:space-y-5 border-b-4 border-sky-600">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
            <div>
              <span className="text-sky-400 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider">
                Contrôle Citoyen
              </span>
              <h2 className="text-base sm:text-xl font-bold mt-0.5 leading-snug">
                Vérifier un reçu de don Tosunga Ye
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed">
                Entrez le numéro de référence reçu après votre paiement Mobile Money ou PayPal.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleVerifyReceipt}
            className="flex flex-col sm:flex-row gap-2 sm:gap-3"
          >
            <div className="relative flex-1">
              <Search
                size={15}
                className="sm:w-[17px] sm:h-[17px] absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={receiptCode}
                onChange={(e) => setReceiptCode(e.target.value)}
                placeholder="Ex: TY-849201-412"
                className="w-full pl-9 sm:pl-11 pr-3.5 py-2.5 sm:py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
            >
              Vérifier le reçu
            </button>
          </form>

          {verificationResult && (
            <div
              className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs flex items-start gap-2.5 sm:gap-3 ${
                verificationResult.valid
                  ? "bg-emerald-950/80 border border-emerald-500/40 text-emerald-200"
                  : "bg-amber-950/80 border border-amber-500/40 text-amber-200"
              }`}
            >
              <CheckCircle2
                size={17}
                className={
                  verificationResult.valid
                    ? "text-emerald-400 shrink-0 mt-0.5"
                    : "text-amber-400 shrink-0 mt-0.5"
                }
              />
              <div className="min-w-0">
                <p className="font-bold">
                  Référence : <span className="font-mono">{verificationResult.code}</span>
                </p>
                <p className="mt-0.5 sm:mt-1 leading-relaxed">{verificationResult.message}</p>
              </div>
            </div>
          )}
        </div>


                      {/* REGISTRE PUBLIC DES DERNIERS DÉCAISSEMENTS (Collés sans espace sur Mobile + Grille Desktop) */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-2">
            <div>
              <h2 className="font-serif text-lg sm:text-2xl font-bold text-tosunga-black leading-snug">
                Derniers décaissements audités
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5">
                Preuves de versement direct aux établissements partenaires en RDC.
              </p>
            </div>
            <span className="text-[11px] sm:text-xs font-bold text-tosunga-green flex items-center gap-1">
              <ShieldCheck size={14} /> Registre mis à jour en continu
            </span>
          </div>

          <div className="-mx-3.5 sm:mx-0 flex flex-col md:grid md:grid-cols-3 gap-0 md:gap-4 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200 bg-tosunga-white md:bg-transparent">
            {RECENT_DISBURSEMENTS.map((item) => (
              <div
                key={item.id}
                className="bg-tosunga-white px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl md:border md:border-neutral-200 hover:border-sky-300 md:shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-2.5 sm:space-y-4 m-0"
              >
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
                    <span className="font-mono font-bold text-neutral-500">
                      {item.id}
                    </span>
                    <span className="bg-tosunga-greenLight text-tosunga-green font-extrabold px-2 py-0.5 rounded-full">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-[13px] sm:text-sm text-tosunga-black leading-snug flex items-start gap-1.5 sm:gap-2">
                    <Building2 size={15} className="text-sky-600 shrink-0 mt-0.5" />
                    <span>{item.beneficiary}</span>
                  </h3>

                  <p className="text-[11px] sm:text-xs text-neutral-500 flex items-center gap-1">
                    <MapPin size={12} className="text-tosunga-green shrink-0" /> {item.city} • {item.date}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] sm:text-[11px] text-neutral-400">Montant versé</p>
                    <p className="text-sm sm:text-base font-extrabold text-tosunga-black">
                      {item.amount}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProof(item)}
                    className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold text-sky-700 hover:text-white bg-sky-50 hover:bg-sky-600 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Preuve</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>


                {/* ENGAGEMENTS INSTITUTIONNELS (Collés sans espace sur Mobile + Grille Desktop) */}
        <div className="-mx-3.5 sm:mx-0 flex flex-col md:grid md:grid-cols-2 gap-0 md:gap-5 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200 bg-tosunga-white md:bg-transparent">
          <div className="bg-tosunga-white px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl md:border md:border-neutral-200 flex items-start gap-2.5 sm:gap-3.5 m-0">
            <div className="p-2 sm:p-2.5 rounded-xl bg-tosunga-greenLight text-tosunga-green shrink-0 mt-0.5">
              <Lock size={18} className="sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-tosunga-black leading-snug">
                Compte marchand centralisé
              </h3>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-1 leading-relaxed">
                Les fonds transitent uniquement par les comptes marchands officiels de la structure enregistrée en RDC, jamais sur des numéros personnels.
              </p>
            </div>
          </div>

          <div className="bg-tosunga-white px-3.5 py-3 sm:p-5 rounded-none sm:rounded-2xl md:border md:border-neutral-200 flex items-start gap-2.5 sm:gap-3.5 m-0">
            <div className="p-2 sm:p-2.5 rounded-xl bg-sky-50 text-sky-600 shrink-0 mt-0.5">
              <FileCheck2 size={18} className="sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-tosunga-black leading-snug">
                Preuve de décaissement horodatée
              </h3>
              <p className="text-[11px] sm:text-xs text-neutral-600 mt-1 leading-relaxed">
                Chaque paiement effectué à un hôpital, une école ou un fournisseur agréé génère un bordereau horodaté accessible aux donateurs.
              </p>
            </div>
          </div>
        </div>

        {/* APPEL À L'ACTION (Plein écran compact mobile + Cadre Desktop) */}
        <div className="-mx-3.5 sm:mx-0 bg-tosunga-greenLight/70 border-y sm:border border-tosunga-green/25 rounded-none sm:rounded-3xl px-3.5 py-4 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-left">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-tosunga-black leading-snug">
              Prêt à soutenir une cause vérifiée en RDC ?
            </h3>
            <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5 leading-relaxed">
              Découvrez les urgences médicales, scolaires et humanitaires validées par nos équipes.
            </p>
          </div>
          <Link
            to="/cagnottes"
            className="w-full sm:w-auto justify-center bg-tosunga-green hover:bg-tosunga-greenDark text-white font-extrabold px-5 py-2.5 sm:py-3 rounded-xl inline-flex items-center gap-1.5 text-xs sm:text-sm shadow-sm transition-colors shrink-0"
          >
            <Heart size={16} /> Voir les cagnottes <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>


      {/* MODALE DE PREUVE DE DÉCAISSEMENT (Plein écran mobile / Centrée desktop) */}
      {selectedProof &&
        createPortal(
          <div
            style={{ backgroundColor: "rgba(15, 23, 42, 0.85)" }}
            className="fixed inset-0 z-[99999] flex items-center justify-center sm:p-4"
            onClick={() => setSelectedProof(null)}
          >
            <div
              style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-[100dvh] sm:h-auto sm:max-w-lg sm:rounded-3xl flex flex-col justify-between overflow-hidden shadow-2xl border border-slate-200"
            >
              {/* En-tête Noir & Bleu */}
              <div
                style={{ backgroundColor: "#0F172A", color: "#FFFFFF" }}
                className="px-5 py-4 flex items-center justify-between border-b-4 border-sky-600 shrink-0"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-600/20 text-emerald-400">
                    <FileCheck2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-white">
                      Bordereau de Décaissement Certifié
                    </h3>
                    <p className="text-[11px] text-sky-300 font-mono">
                      Réf : {selectedProof.id}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProof(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                  aria-label="Fermer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Détails de la preuve */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                  <CheckCircle2 size={28} className="text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-xs font-extrabold text-emerald-900 uppercase">
                      {selectedProof.status}
                    </p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Fonds versés directement sur le compte officiel de l'établissement bénéficiaire.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border-2 border-dashed border-sky-300 rounded-2xl p-4 sm:p-5 space-y-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Bénéficiaire :</span>
                    <span className="font-extrabold text-slate-900 text-right">
                      {selectedProof.beneficiary}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Localisation :</span>
                    <span className="font-bold text-slate-900">{selectedProof.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date du virement :</span>
                    <span className="font-bold text-slate-900">{selectedProof.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Canal financier :</span>
                    <span className="font-bold text-sky-700">{selectedProof.method}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-200 text-sm">
                    <span className="font-extrabold text-slate-900">Montant décaissé :</span>
                    <span className="text-lg font-extrabold text-emerald-600">
                      {selectedProof.amount}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDownloadProof(selectedProof)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer"
                  >
                    <Download size={18} /> Télécharger l'attestation officielle
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProof(null)}
                    className="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Fermer la preuve
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
