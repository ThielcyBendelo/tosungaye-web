import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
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

  // Calcul automatique des commissions (Cause + Plateforme + Opérateur)
  const breakdown = calculateTransactionFees(Number(netAmount) || 0, currency);

  // Données simulées (à remplacer par fetch(`/api/campaigns/${id}`))
  const campaign = {
    id: id || "1",
    title: "Intervention chirurgicale urgente pour maman Béatrice à Kinshasa",
    category: "Santé",
    location: "Kinshasa, Gombe",
    targetAmount: 1500,
    currentAmount: 980,
    story:
      "Maman Béatrice souffre d'une complication cardiaque nécessitant une opération immédiate à l'hôpital général de Kinshasa. La famille a déjà réuni une partie des fonds mais il manque 520 USD pour bloquer le bloc opératoire.\n\nChaque contribution est versée directement sur le compte de l'hôpital sous supervision de Tosunga Ye.",
    imageUrl:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=1000",
  };

  const progress = Math.min(
    Math.round((campaign.currentAmount / campaign.targetAmount) * 100),
    100
  );
  const presetAmounts = currency === "USD" ? [5, 10, 20, 50, 100] : [2500, 5000, 10000, 25000, 50000];

  const handleDonate = async (e) => {
    e.preventDefault();
    if (netAmount <= 0) return;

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
          donorName,
          donorPhone,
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
                <span className="text-sm text-neutral-500">• {campaign.location}</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mb-4">
                {campaign.title}
              </h1>

              <p className="text-neutral-700 leading-relaxed whitespace-pre-line text-base">
                {campaign.story}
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

            <form onSubmit={handleDonate} className="space-y-5">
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

              {/* Montant net du don */}
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500 mb-2">
                  2. Montant net pour la cause
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {presetAmounts.map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setNetAmount(preset)}
                      className={`py-2 text-sm font-bold rounded-xl border transition-all cursor-pointer ${
                        netAmount === preset
                          ? "border-tosunga-green bg-tosunga-greenLight text-tosunga-green"
                          : "border-neutral-200 text-tosunga-black hover:border-tosunga-black"
                      }`}
                    >
                      {preset} {currency === "USD" ? "$" : "FC"}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={1}
                  value={netAmount}
                  onChange={(e) => setNetAmount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 font-bold text-tosunga-black focus:outline-none focus:border-tosunga-green"
                  placeholder="Autre montant..."
                  required
                />
              </div>

              {/* Détail transparent des commissions */}
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-tosunga-black pb-1 border-b border-neutral-200">
                  <Info size={14} className="text-tosunga-green" /> Détail de votre contribution
                </div>
                <div className="flex justify-between text-neutral-700">
                  <span>Don net pour le bénéficiaire :</span>
                  <span className="font-bold text-tosunga-black">
                    {breakdown.netDonation} {currency}
                  </span>
                </div>
                                <div className="flex justify-between text-neutral-600">
                  <span>Commission plateforme Tosunga Ye (5%) :</span>
                  <span>
                    {breakdown.platformFee} {currency}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Frais opérateur Mobile Money / Carte (3.5%) :</span>
                  <span>
                    {breakdown.operatorFee} {currency}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-tosunga-black pt-2 border-t border-neutral-200">
                  <span>Total à payer :</span>
                  <span className="text-tosunga-green">
                    {breakdown.totalToPay} {currency}
                  </span>
                </div>
              </div>

              {/* Infos Donateur */}
              <div className="space-y-3">
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Votre nom (ou laisser vide pour Anonyme)"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                />
                <input
                  type="tel"
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  placeholder="Numéro Mobile Money (ex: +243...)"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                  required
                />
              </div>

              {/* Bouton de paiement */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                {loading
                  ? "Connexion sécurisée..."
                  : `Payer ${breakdown.totalToPay} ${currency}`}
              </button>

              {/* Logos Moyens de paiement */}
              <div className="pt-2 border-t border-neutral-100 text-center">
                <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-1 mb-2">
                  <Lock size={12} className="text-tosunga-green" /> Centralisé sur le compte marchand Tosunga Ye
                </p>
                <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-neutral-700">
                  <span className="flex items-center gap-1 bg-neutral-100 px-2.5 py-1 rounded-md">
                    <Smartphone size={13} className="text-tosunga-green" /> M-Pesa • Airtel • Orange
                  </span>
                  <span className="flex items-center gap-1 bg-neutral-100 px-2.5 py-1 rounded-md">
                    <CreditCard size={13} className="text-tosunga-black" /> Visa / MC
                  </span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
