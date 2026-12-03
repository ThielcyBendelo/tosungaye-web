import React from "react";
import { TrendingUp, Globe, Smartphone, Heart } from "lucide-react";

export default function Analytics() {
  const operatorShare = [
    { name: "M-Pesa (Vodacom RDC)", percent: 44, color: "bg-tosunga-green" },
    { name: "Cartes Visa / Mastercard (Diaspora)", percent: 32, color: "bg-tosunga-black" },
    { name: "Airtel Money RDC", percent: 15, color: "bg-neutral-600" },
    { name: "Orange Money RDC", percent: 9, color: "bg-neutral-400" },
  ];

  const categoryShare = [
    { name: "Santé & Urgences médicales", amount: "9 400 $", percent: 63 },
    { name: "Éducation & Scolarité", amount: "3 150 $", percent: 21 },
    { name: "Sinistres & Logement", amount: "2 300 $", percent: 16 },
  ];

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <span className="text-xs font-bold text-tosunga-green uppercase tracking-wider">
          Data & Pitch Investisseurs
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mt-1">
          Analyse d'Impact & Répartition des Flux
        </h1>
      </div>

      {/* Indicateurs de traction */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Don moyen RDC</span>
            <Smartphone size={18} className="text-tosunga-green" />
          </div>
          <p className="text-3xl font-extrabold text-tosunga-black">14,50 $</p>
          <p className="text-xs text-neutral-500">Principalement via Mobile Money</p>
        </div>

        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Don moyen Diaspora</span>
            <Globe size={18} className="text-tosunga-black" />
          </div>
          <p className="text-3xl font-extrabold text-tosunga-black">68,00 $</p>
          <p className="text-xs text-neutral-500">Europe, Amérique du Nord, Afrique</p>
        </div>

        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Taux de réussite cagnottes</span>
            <TrendingUp size={18} className="text-tosunga-green" />
          </div>
          <p className="text-3xl font-extrabold text-tosunga-green">84%</p>
          <p className="text-xs text-neutral-500">Atteignent 100% de leur objectif</p>
        </div>
      </div>

      {/* Graphiques en barres comparatives */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-tosunga-white p-6 sm:p-8 rounded-3xl border border-neutral-200 space-y-6">
          <h2 className="font-bold text-lg text-tosunga-black">
            Répartition par moyen de paiement
          </h2>
          <div className="space-y-5">
            {operatorShare.map((op) => (
              <div key={op.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-tosunga-black">{op.name}</span>
                  <span className="text-tosunga-green">{op.percent}%</span>
                </div>
                <div className="w-full bg-neutral-100 h-3 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${op.percent}%` }}
                    className={`${op.color} h-3 rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-tosunga-white p-6 sm:p-8 rounded-3xl border border-neutral-200 space-y-6">
          <h2 className="font-bold text-lg text-tosunga-black flex items-center gap-2">
            <Heart size={18} className="text-tosunga-green" /> Volume par secteur d'intervention
          </h2>
          <div className="space-y-5">
            {categoryShare.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-tosunga-black">{cat.name}</span>
                  <span className="text-neutral-600">
                    {cat.amount} ({cat.percent}%)
                  </span>
                </div>
                <div className="w-full bg-neutral-100 h-3 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${cat.percent}%` }}
                    className="bg-tosunga-green h-3 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
