import React from "react";
import { Link } from "react-router-dom";
import { FilePlus2, ShieldCheck, Smartphone, Building2, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: FilePlus2,
    title: "1. Soumission du dossier",
    description:
      "Toute personne en difficulté en RDC publie son besoin en joignant sa pièce d'identité et un justificatif officiel (devis médical, facture scolaire, constat).",
  },
  {
    icon: ShieldCheck,
    title: "2. Audit et validation sous 24h",
    description:
      "L'équipe Tosunga Ye vérifie l'authenticité des documents et contacte l'établissement concerné avant de mettre la cagnotte en ligne.",
  },
  {
    icon: Smartphone,
    title: "3. Collecte mondiale & Mobile Money",
    description:
      "Les donateurs au Congo et dans la diaspora contribuent en USD ou CDF via M-Pesa, Airtel Money, Orange Money, Visa ou Mastercard.",
  },
  {
    icon: Building2,
    title: "4. Paiement direct et preuve publiée",
    description:
      "Dès que l'objectif est atteint, Tosunga Ye règle directement l'hôpital, l'école ou le fournisseur et publie le reçu de paiement sur la page.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-tosunga-white py-6 sm:py-14 pb-20 sm:pb-16 px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* En-tête compact sur mobile */}
        <div className="text-left sm:text-center max-w-2xl mx-auto mb-5 sm:mb-12">
          <span className="inline-block bg-tosunga-greenLight text-tosunga-green text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase tracking-wider">
            Fonctionnement
          </span>
          <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-tosunga-black mt-1.5 sm:mt-2.5 leading-tight">
            Comment fonctionne Tosunga Ye ?
          </h1>
          <p className="text-neutral-600 text-xs sm:text-sm mt-1.5 sm:mt-2.5 leading-relaxed">
            Un processus simple, rapide et conçu pour éliminer tout risque de détournement des dons.
          </p>
        </div>

        {/* Étapes : Collées bord à bord sans espace sur mobile (-mx-3.5 gap-0 divide-y) */}
        <div className="-mx-3.5 sm:mx-0 flex flex-col md:grid md:grid-cols-2 gap-0 md:gap-6 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200 mb-6 sm:mb-12">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="px-3.5 py-3.5 sm:p-6 rounded-none md:rounded-2xl md:border md:border-neutral-200 bg-tosunga-white md:bg-neutral-50 flex items-start gap-3 sm:gap-4 m-0"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-tosunga-black text-tosunga-green flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={18} className="sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm sm:text-base font-bold text-tosunga-black leading-snug">
                    {step.title}
                  </h2>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bannière d'action compacte (plein écran bord à bord sur mobile) */}
        <div className="-mx-3.5 sm:mx-0 bg-tosunga-black text-tosunga-white rounded-none sm:rounded-3xl p-4 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-base sm:text-xl font-bold leading-snug">
              Prêt à agir ou à demander du soutien ?
            </h3>
            <p className="text-neutral-400 text-xs mt-1">
              Chaque contribution compte, dès 1 USD ou 2 500 CDF.
            </p>
          </div>
          <div className="flex flex-row w-full md:w-auto gap-2.5 sm:gap-3">
            <Link
              to="/cagnottes"
              className="flex-1 md:flex-initial text-center bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-colors"
            >
              Voir les causes
            </Link>
            {/* <Link
              to="/demander-aide"
              className="flex-1 md:flex-initial justify-center bg-tosunga-white text-tosunga-black font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 hover:bg-neutral-100 transition-colors"
            >
              Lancer un appel <ArrowRight size={14} />
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
}
