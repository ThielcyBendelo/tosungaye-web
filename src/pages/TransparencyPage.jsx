import React from "react";
import { ShieldCheck, Lock, Percent, FileCheck2 } from "lucide-react";

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full uppercase">
            Gouvernance & Traçabilité
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-tosunga-black mt-3">
            Notre charte de transparence financière
          </h1>
          <p className="text-neutral-600 mt-3 max-w-2xl mx-auto">
            La confiance est le socle de Tosunga Ye. Voici exactement comment chaque franc ou dollar est collecté, sécurisé et reversé.
          </p>
        </div>

        {/* Répartition claire d'une transaction */}
        <div className="bg-tosunga-white p-8 rounded-3xl border-2 border-tosunga-black shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-tosunga-greenLight text-tosunga-green p-3 rounded-2xl">
              <Percent size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-tosunga-black">
                Décomposition transparente de chaque don
              </h2>
              <p className="text-xs text-neutral-500">Aucun frais caché prélevé sur la cagnotte du bénéficiaire</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-tosunga-greenLight border border-tosunga-green/20">
              <p className="text-2xl font-extrabold text-tosunga-green">100%</p>
              <p className="font-bold text-sm text-tosunga-black mt-1">Du don net au bénéficiaire</p>
              <p className="text-xs text-neutral-600 mt-2">
                Le montant choisi par le donateur pour la cause est intégralement affecté au règlement de la facture.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-100 border border-neutral-200">
              <p className="text-2xl font-extrabold text-tosunga-black">5%</p>
              <p className="font-bold text-sm text-tosunga-black mt-1">Commission Tosunga Ye</p>
              <p className="text-xs text-neutral-600 mt-2">
                Ajoutée au paiement pour financer l'audit des dossiers sur le terrain, l'hébergement et la sécurité.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-100 border border-neutral-200">
              <p className="text-2xl font-extrabold text-tosunga-black">~3.5%</p>
              <p className="font-bold text-sm text-tosunga-black mt-1">Frais opérateurs</p>
              <p className="text-xs text-neutral-600 mt-2">
                Reversés directement aux agrégateurs Mobile Money (M-Pesa, Airtel, Orange) et réseaux Visa/Mastercard.
              </p>
            </div>
          </div>
        </div>

        {/* Engagements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 flex items-start gap-4">
            <Lock className="text-tosunga-green shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-tosunga-black">Compte marchand centralisé</h3>
              <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                Les fonds transitent uniquement par les comptes marchands officiels de la structure enregistrée en RDC, jamais sur des numéros personnels.
              </p>
            </div>
          </div>

          <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 flex items-start gap-4">
            <FileCheck2 className="text-tosunga-green shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-tosunga-black">Preuve de décaissement</h3>
              <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                Chaque paiement effectué à un hôpital ou une école génère un reçu horodaté accessible aux donateurs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
