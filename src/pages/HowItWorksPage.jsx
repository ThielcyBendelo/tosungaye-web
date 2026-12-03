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
    <div className="min-h-screen bg-tosunga-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full uppercase">
            Fonctionnement
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-tosunga-black mt-3">
            Comment fonctionne Tosunga Ye ?
          </h1>
          <p className="text-neutral-600 mt-3">
            Un processus simple, rapide et conçu pour éliminer tout risque de détournement des dons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-3xl border border-neutral-200 bg-neutral-50 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-tosunga-black text-tosunga-green flex items-center justify-center">
                  <Icon size={24} />
                </div>
                <h2 className="text-xl font-bold text-tosunga-black">{step.title}</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-tosunga-black text-tosunga-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold">Prêt à agir ou à demander du soutien ?</h3>
            <p className="text-neutral-400 text-sm mt-1">
              Chaque contribution compte, dès 1 USD ou 2 500 CDF.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/cagnottes"
              className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Voir les causes
            </Link>
            <Link
              to="/demander-aide"
              className="bg-tosunga-white text-tosunga-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-neutral-100 transition-colors"
            >
              Lancer un appel <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
