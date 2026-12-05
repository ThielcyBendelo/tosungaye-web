import React, { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation, Link } from "react-router-dom";
import { getCampaignById } from "../data/campaignsData";
import PaymentModal from "../components/PaymentModal";
import ProofModal from "../components/ProofModal";

import {
  ShieldCheck,
  FileText,
  Smartphone,
  CreditCard,
  Lock,
  Info,
} from "lucide-react";
import { calculateTransactionFees } from "../lib/fees";

export default function CampaignDetailPage() {
  const { id } = useParams();
  const [currency, setCurrency] = useState("USD");
  const [netAmount, setNetAmount] = useState(20);
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const location = useLocation();
  const campaign = location.state?.campaign || getCampaignById(id);
  const [isProofModalOpen, setIsProofModalOpen] = useState(false);


  // Calcul automatique des commissions (Cause + Plateforme + Opérateur)
  const breakdown = calculateTransactionFees(Number(netAmount) || 0, currency);
    const presetAmounts =
    currency === "USD" ? [50, 100, 200, 500, 1000, 1500] : new Array(25000, 50000, 100000, 250000, 500000, 1000000);

  // 1. SÉCURITÉ PLACÉE EN PREMIER
  if (!campaign) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-xl font-bold text-tosunga-black mb-2">
          Cagnotte introuvable ou en cours de vérification
        </h2>
        <p className="text-sm text-neutral-500 mb-6 max-w-md">
          Cette cause n'est plus disponible ou son identifiant est incorrect.
        </p>
        <Link
          to="/cagnottes"
          className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          Voir toutes les cagnottes vérifiées
        </Link>
      </div>
    );
  }

  // 2. CALCUL DE LA PROGRESSION
  const progress = Math.min(
    Math.round((campaign.currentAmount / campaign.targetAmount) * 100),
    100
  );

  // Ouvre la modale plein écran mobile / centrée desktop
  const handleOpenPaymentModal = (e) => {
    e.preventDefault();
    if (Number(netAmount) <= 0) return;
    setIsPaymentModalOpen(true);
  };

  // Envoi final vers votre serveur backend depuis la modale
  const handleConfirmPayment = async ({ paymentMethod, email }) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: campaign.id,
          netAmount: breakdown.netDonation,
          platformFee: breakdown.platformFee,
          operatorFee: breakdown.operatorFee,
          totalAmount: breakdown.totalToPay,
          currency,
          paymentMethod,
          donorName,
          donorPhone,
          donorEmail: email,
        }),
      });
      const data = await res.json();
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        alert(data.error || "Impossible d'initialiser le paiement.");
      }
    } catch (error) {
      alert("Erreur de connexion au serveur de paiement.");
    } finally {
      setLoading(false);
    }
  };

  return (
        <div className="min-h-screen bg-neutral-100 sm:bg-neutral-50 py-0 sm:py-10 px-0 sm:px-6 lg:px-8 pb-20 sm:pb-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-7 divide-y-4 divide-neutral-200 lg:divide-y-0">
        {/* Colonne Gauche : Histoire & Preuves (2/3) */}
        <div className="lg:col-span-2 space-y-0 sm:space-y-6">
          <div className="bg-tosunga-white rounded-none sm:rounded-3xl overflow-hidden border-b sm:border border-neutral-200 sm:shadow-sm">
            <img
              src={campaign.imageUrl}
              alt={campaign.title}
              className="w-full h-56 sm:h-72 object-cover brightness-105"
            />

            <div className="p-4 sm:p-7">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 mb-2.5 sm:mb-4">
                <span className="bg-tosunga-black text-tosunga-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase">
                  {campaign.category}
                </span>
                <span className="bg-tosunga-greenLight text-tosunga-green text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 border border-tosunga-green/20">
                  <ShieldCheck size={13} className="sm:w-[15px] sm:h-[15px]" /> Dossier vérifié
                </span>
                <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">
                  • {campaign.location || campaign.city}
                </span>
              </div>

              <h1 className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-tosunga-black leading-snug mb-2.5 sm:mb-4">
                {campaign.title}
              </h1>

              <p className="text-neutral-700 leading-relaxed whitespace-pre-line text-xs sm:text-sm">
                {campaign.story || campaign.description}
              </p>

             {/* Encart Transparence compact */}
<div className="mt-5 sm:mt-7 p-3 sm:p-4 bg-neutral-50 rounded-xl sm:rounded-2xl border border-neutral-200 flex items-center justify-between gap-2.5">
  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
    <div className="bg-tosunga-black text-tosunga-white p-2 sm:p-2.5 rounded-lg sm:rounded-xl shrink-0">
      <FileText size={16} className="sm:w-5 sm:h-5" />
    </div>
    <div className="min-w-0">
      <p className="text-xs sm:text-sm font-bold text-tosunga-black truncate">
        Justificatif officiel validé
      </p>
      <p className="text-[11px] sm:text-xs text-neutral-600 line-clamp-1">
        Document audité par l'équipe Tosunga Ye RDC.
      </p>
    </div>
  </div>
  <button
    type="button"
    onClick={() => setIsProofModalOpen(true)}
    className="text-[11px] sm:text-xs font-bold text-tosunga-green hover:text-tosunga-greenDark underline cursor-pointer shrink-0"
  >
    Voir la preuve
  </button>
</div>
</div>
</div>
</div>

               {/* Colonne Droite : Module de Don & Commissions (1/3) */}
        <div className="lg:col-span-1">
          <div className="bg-tosunga-white rounded-none sm:rounded-3xl p-4 sm:p-6 border-0 sm:border-2 sm:border-tosunga-black sm:shadow-lg lg:sticky lg:top-24">
            {/* Progression */}
            <div className="mb-4 sm:mb-6">
              <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-tosunga-black">
                  {campaign.currentAmount} $
                </span>
                <span className="text-xs sm:text-sm font-medium text-neutral-500">
                  sur {campaign.targetAmount} $ objectif
                </span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2 sm:h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8 }}
                  className="bg-tosunga-green h-full rounded-full"
                />
              </div>
            </div>

            <form onSubmit={handleOpenPaymentModal} className="space-y-3.5 sm:space-y-5">
              {/* Sélecteur de devise */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase text-neutral-500 mb-1.5 sm:mb-2">
                  1. Choisissez votre devise
                </label>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 bg-neutral-100 p-1 rounded-xl">
                  {["USD", "CDF"].map((curr) => (
                    <button
                      type="button"
                      key={curr}
                      onClick={() => {
                        setCurrency(curr);
                        setNetAmount(curr === "USD" ? 20 : 10000);
                      }}
                      className={`py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                        currency === curr
                          ? "bg-tosunga-black text-tosunga-white shadow"
                          : "text-neutral-600 hover:text-tosunga-black"
                      }`}
                    >
                      {curr === "USD" ? "Dollars ($)" : "Francs (CDF)"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Montants prédéfinis */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase text-neutral-500 mb-1.5 sm:mb-2">
                  2. Montant du don ({currency})
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                  {presetAmounts.map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setNetAmount(amt)}
                      className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                        Number(netAmount) === amt
                          ? "bg-tosunga-green text-tosunga-white border-tosunga-green"
                          : "bg-neutral-50 text-tosunga-black border-neutral-200 hover:border-tosunga-green"
                      }`}
                    >
                      {amt.toLocaleString()} {currency}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="1"
                  required
                  value={netAmount}
                  onChange={(e) => setNetAmount(e.target.value)}
                  className="w-full px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm font-bold focus:outline-none focus:border-tosunga-green"
                />
              </div>

              {/* Transparence des frais */}
              <div className="bg-neutral-50 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-neutral-200 text-[11px] sm:text-xs space-y-1 sm:space-y-1.5">
                <div className="flex justify-between text-neutral-600">
                  <span>Don net pour la cause :</span>
                  <span className="font-bold text-tosunga-black">
                    {breakdown.netDonation} {currency}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span className="flex items-center gap-1">
                    Frais plateforme & opérateur <Info size={12} />
                  </span>
                  <span>
                    {(breakdown.platformFee + breakdown.operatorFee).toFixed(2)} {currency}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-tosunga-black pt-1.5 border-t border-neutral-200 text-xs sm:text-sm">
                  <span>Total à payer :</span>
                  <span className="text-tosunga-green">
                    {breakdown.totalToPay} {currency}
                  </span>
                </div>
              </div>

              {/* Bouton qui déclenche la modale plein écran mobile / PayPal & Mobile Money */}
              <button
                type="submit"
                className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold py-3 sm:py-4 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm sm:text-base shadow-md cursor-pointer"
              >
                <Lock size={16} className="sm:w-[18px] sm:h-[18px]" /> Payer {breakdown.totalToPay} {currency}
              </button>

              <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] text-neutral-500 font-medium">
                <span className="flex items-center gap-1">
                  <Smartphone size={12} className="text-tosunga-green sm:w-[13px] sm:h-[13px]" /> Mobile Money RDC
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <CreditCard size={12} className="text-tosunga-green sm:w-[13px] sm:h-[13px]" /> PayPal & Carte
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>


            {/* Modale de paiement plein écran sur mobile */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        campaign={campaign}
        breakdown={breakdown}
        currency={currency}
        donorName={donorName}
        setDonorName={setDonorName}
        donorPhone={donorPhone}
        setDonorPhone={setDonorPhone}
        onConfirmPayment={handleConfirmPayment}
        loading={loading}
      />

      {/* Modale plein écran de vérification des justificatifs officiels */}
      <ProofModal
        isOpen={isProofModalOpen}
        onClose={() => setIsProofModalOpen(false)}
        campaign={campaign}
      />
    </div>
  );
}
