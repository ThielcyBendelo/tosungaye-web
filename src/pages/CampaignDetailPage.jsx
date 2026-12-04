import React, { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation, Link } from "react-router-dom";
import { getCampaignById } from "../data/campaignsData";
import PaymentModal from "../components/PaymentModal";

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

  // Calcul automatique des commissions (Cause + Plateforme + Opérateur)
  const breakdown = calculateTransactionFees(Number(netAmount) || 0, currency);
    const presetAmounts =
    currency === "USD" ? [5, 10, 20, 50, 100] : new Array(2500, 5000, 10000, 25000, 50000);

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
    <div className="min-h-screen bg-neutral-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Colonne Gauche : Histoire & Preuves (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-tosunga-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm">
            <img
              src={campaign.imageUrl}
              alt={campaign.title}
              className="w-full h-80 object-cover"
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-tosunga-black text-tosunga-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {campaign.category}
                </span>
                <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-tosunga-green/20">
                  <ShieldCheck size={15} /> Dossier vérifié par Tosunga Ye
                </span>
                <span className="text-sm text-neutral-500">
                  • {campaign.location || campaign.city}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mb-4">
                {campaign.title}
              </h1>

              <p className="text-neutral-700 leading-relaxed whitespace-pre-line text-base">
                {campaign.story || campaign.description}
              </p>

              {/* Encart Transparence */}
              <div className="mt-8 p-4 bg-neutral-100 rounded-2xl border border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-tosunga-black text-tosunga-white p-2.5 rounded-xl">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-tosunga-black">
                      Justificatif médical validé
                    </p>
                    <p className="text-xs text-neutral-600">
                      Facture proforma de l'hôpital auditée par l'équipe Tosunga Ye.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-tosunga-green underline cursor-pointer">
                  Voir la preuve
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne Droite : Module de Don & Commissions (1/3) */}
        <div className="lg:col-span-1">
          <div className="bg-tosunga-white rounded-3xl p-6 border-2 border-tosunga-black shadow-lg sticky top-24">
            {/* Progression */}
            <div className="mb-6">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-3xl font-extrabold text-tosunga-black">
                  {campaign.currentAmount} $
                </span>
                <span className="text-sm font-medium text-neutral-500">
                  sur {campaign.targetAmount} $ objectif
                </span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8 }}
                  className="bg-tosunga-green h-3 rounded-full"
                />
              </div>
            </div>

            <form onSubmit={handleOpenPaymentModal} className="space-y-5">
              {/* Sélecteur de devise */}
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500 mb-2">
                  1. Choisissez votre devise
                </label>
                <div className="grid grid-cols-2 gap-2 bg-neutral-100 p-1 rounded-xl">
                  {["USD", "CDF"].map((curr) => (
                    <button
                      type="button"
                      key={curr}
                      onClick={() => {
                        setCurrency(curr);
                        setNetAmount(curr === "USD" ? 20 : 10000);
                      }}
                      className={`py-2 text-sm font-bold rounded-lg transition-all cursor-pointer ${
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
                <label className="block text-xs font-bold uppercase text-neutral-500 mb-2">
                  2. Montant du don ({currency})
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {presetAmounts.map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setNetAmount(amt)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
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
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-bold focus:outline-none focus:border-tosunga-green"
                />
              </div>
              {/* Transparence des frais */}
              <div className="bg-neutral-50 p-3.5 rounded-2xl border border-neutral-200 text-xs space-y-1.5">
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
                <div className="flex justify-between font-extrabold text-tosunga-black pt-1.5 border-t border-neutral-200 text-sm">
                  <span>Total à payer :</span>
                  <span className="text-tosunga-green">
                    {breakdown.totalToPay} {currency}
                  </span>
                </div>
              </div>

              {/* Bouton qui déclenche la modale plein écran mobile / PayPal & Mobile Money */}
              <button
                type="submit"
                className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors text-base shadow-md cursor-pointer"
              >
                <Lock size={18} /> Payer {breakdown.totalToPay} {currency}
              </button>

              <div className="flex items-center justify-center gap-3 text-[11px] text-neutral-500 font-medium">
                <span className="flex items-center gap-1">
                  <Smartphone size={13} className="text-tosunga-green" /> Mobile Money RDC
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <CreditCard size={13} className="text-tosunga-green" /> PayPal & Carte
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
    </div>
  );
}
