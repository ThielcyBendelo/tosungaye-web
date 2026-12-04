import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  HelpCircle,
  Star,
  Cog,
  Target,
  ShieldAlert,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Heart,
} from "lucide-react";

const MODAL_CONTENT = {
  "/faq": {
    title: "Foire Aux Questions (FAQ)",
    subtitle: "Tout savoir sur le fonctionnement de Tosunga Ye en RDC",
    icon: HelpCircle,
    badge: "Questions Fréquentes",
    renderBody: () => (
      <div className="space-y-4">
        {[
          {
            q: "Comment Tosunga Ye vérifie-t-il l'authenticité des demandes d'aide ?",
            a: "Chaque dossier fait l'objet d'un contrôle rigoureux : vérification de la pièce d'identité du demandeur, appel ou visite terrain, et authentification directe des factures auprès de l'hôpital, de l'école ou du fournisseur concerné.",
          },
          {
            q: "Quels moyens de paiement sont acceptés ?",
            a: "Vous pouvez contribuer depuis la RDC via M-Pesa, Airtel Money, Orange Money et Afrimoney en USD ou en CDF, ainsi que depuis la diaspora via PayPal, Visa et Mastercard.",
          },
          {
            q: "L'argent est-il remis en espèces au demandeur ?",
            a: "Pour garantir une transparence totale, Tosunga Ye privilégie le règlement direct aux établissements partenaires (hôpitaux, écoles, fournisseurs agréés) avec publication d'une preuve horodatée.",
          },
          {
            q: "Quels sont les frais appliqués sur un don ?",
            a: "100 % du montant net choisi pour la cause est affecté au bénéficiaire. Une commission transparente de 5 % (fonctionnement & audit terrain) ainsi que les frais d'opérateur (~3,5 %) sont affichés clairement avant validation.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5"
          >
            <h4 className="font-extrabold text-sm text-slate-900">
              {index + 1}. {item.q}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    ),
  },

  "/clients-satisfaits": {
    title: "Témoignages & Impact Terrain",
    subtitle: "Ils ont reçu ou apporté leur soutien grâce à Tosunga Ye",
    icon: Star,
    badge: "Communauté RDC",
    renderBody: () => (
      <div className="space-y-4">
        {[
          {
            name: "Famille Mbala",
            city: "Kinshasa (Kalamu)",
            role: "Bénéficiaire • Urgence Médicale",
            quote:
              "Grâce à la mobilisation des donateurs sur Tosunga Ye, l'opération de maman Béatrice a été réglée directement à l'hôpital en moins de 4 jours. Merci pour le sérieux et le suivi humain.",
          },
          {
            name: "Patrick Kabongo",
            city: "Lubumbashi",
            role: "Donateur régulier (M-Pesa)",
            quote:
              "Ce qui m'a convaincu, c'est le reçu officiel immédiat et la preuve du virement vers l'école. On sait exactement où va notre argent.",
          },
          {
            name: "Clarisse Ntumba",
            city: "Bruxelles / Diaspora RDC",
            role: "Donatrice (PayPal)",
            quote:
              "Aider la famille au pays sans craindre les détournements était difficile avant. Tosunga Ye apporte enfin la transparence dont la RDC avait besoin.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white border-2 border-slate-100 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-extrabold text-sm text-slate-900">{item.name}</p>
                <p className="text-[11px] font-bold text-sky-700">{item.role}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                <MapPin size={12} /> {item.city}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
              « {item.quote} »
            </p>
          </div>
        ))}
      </div>
    ),
  },

  "/comment-ca-marche": {
    title: "Comment ça fonctionne ?",
    subtitle: "Un parcours simple, sécurisé et 100 % traçable en 4 étapes",
    icon: Cog,
    badge: "Guide Pratique",
    renderBody: () => (
      <div className="space-y-3.5">
        {[
          {
            step: "Étape 1",
            title: "Soumission & Audit du dossier",
            desc: "Le demandeur soumet sa requête avec ses pièces justificatives (facture proforma, attestation médicale ou scolaire). Notre équipe vérifie l'authenticité sous 48h.",
          },
          {
            step: "Étape 2",
            title: "Publication de la cagnotte vérifiée",
            desc: "Une fois validée, la cause reçoit le badge officiel « Vérifié par Tosunga Ye » et devient accessible aux donateurs en RDC et dans la diaspora.",
          },
          {
            step: "Étape 3",
            title: "Contribution Mobile Money ou PayPal",
            desc: "Chaque donateur choisit son montant en USD ou CDF et reçoit instantanément un reçu numérique officiel numéroté.",
          },
          {
            step: "Étape 4",
            title: "Décaissement direct & Preuve publique",
            desc: "Les fonds récoltés sont versés directement à l'établissement partenaire et le bordereau de paiement est publié dans l'espace Transparence.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3.5 bg-slate-50 border border-slate-200 rounded-2xl p-4"
          >
            <span className="bg-slate-900 text-emerald-400 font-extrabold text-xs px-3 py-1.5 rounded-xl shrink-0">
              {item.step}
            </span>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">{item.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    ),
  },

  "/notre-mission": {
    title: "Notre Mission & Vision",
    subtitle: "Digitaliser et sécuriser l'entraide communautaire en RDC",
    icon: Target,
    badge: "Engagement Social",
    renderBody: () => (
      <div className="space-y-5">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5">
          <h4 className="font-extrabold text-base text-slate-900 mb-2">
            « Tosunga Ye » — Tendons-lui la main
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Née à Kinshasa, Tosunga Ye a pour mission de transformer la solidarité congolaise traditionnelle en un levier d'impact rapide, transparent et accessible à tous, de Kinshasa à Goma, Lubumbashi, Matadi et à travers toute la diaspora.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              title: "Zéro opacité financière",
              desc: "Chaque franc collecté est tracé et affecté exclusivement à la cause validée.",
            },
            {
              title: "Inclusion financière locale",
              desc: "Intégration native des opérateurs Mobile Money utilisés au quotidien en RDC.",
            },
            {
              title: "Réactivité face aux urgences",
              desc: "Mobilisation rapide pour la santé, la scolarité et les sinistres humanitaires.",
            },
            {
              title: "Pont avec la diaspora",
              desc: "Permettre aux Congolais de l'étranger de soutenir des projets vérifiés en toute confiance.",
            },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-slate-200 bg-white space-y-1"
            >
              <p className="font-extrabold text-sm text-sky-700 flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                {pillar.title}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  "/politique-confidentialite": {
    title: "Politique de Confidentialité",
    subtitle: "Protection des données personnelles & sécurité des transactions",
    icon: ShieldAlert,
    badge: "Sécurité & Conformité",
    renderBody: () => (
      <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
          <p className="font-extrabold text-slate-900 mb-1">
            1. Collecte minimale et responsable
          </p>
          <p>
            Tosunga Ye collecte uniquement les informations strictement nécessaires au traitement des dons (nom ou pseudonyme, numéro Mobile Money ou adresse email) et à la vérification légale des bénéficiaires.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
          <p className="font-extrabold text-slate-900 mb-1">
            2. Sécurité des paiements & chiffrement
          </p>
          <p>
            Aucune donnée bancaire ou code PIN Mobile Money n'est stocké sur nos serveurs. Toutes les transactions transitent via des passerelles agréées et chiffrées SSL/TLS.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
          <p className="font-extrabold text-slate-900 mb-1">
            3. Droit à l'anonymat et contrôle des données
          </p>
                    <p>
            Tout donateur peut choisir de contribuer de manière anonyme sur les pages publiques. Conformément aux réglementations en vigueur en RDC, vous pouvez demander la rectification ou la suppression de vos données personnelles via <strong>contact@tosungaye.cd</strong>.
          </p>
        </div>
      </div>
    ),
  },
};

export default function AboutInfoModal({ activeRoute, onClose, onNavigateToCauses }) {
  useEffect(() => {
    if (activeRoute) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeRoute]);

  if (!activeRoute || !MODAL_CONTENT[activeRoute]) return null;

  const data = MODAL_CONTENT[activeRoute];
  const IconComponent = data.icon;

  return createPortal(
    <div
      style={{ backgroundColor: "rgba(15, 23, 42, 0.9)" }}
      className="fixed inset-0 z-[99999] flex items-center justify-center sm:p-4"
      onClick={onClose}
    >
      {/* Conteneur 100% BLANC OPAQUE, plein écran sur mobile (masque la barre de navigation) */}
      <div
        style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-3xl flex flex-col justify-between overflow-hidden shadow-2xl border border-slate-200"
      >
        {/* EN-TÊTE NOIR & BLEU OFFICIEL */}
        <div
          style={{ backgroundColor: "#0F172A", color: "#FFFFFF" }}
          className="px-5 py-4 flex items-center justify-between shrink-0 border-b-4 border-sky-600"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400">
              <IconComponent size={22} />
            </div>
            <div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                {data.badge}
              </span>
              <h2 className="font-extrabold text-base sm:text-lg text-white leading-tight">
                {data.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENU DÉFILANT */}
        <div
          style={{ backgroundColor: "#FFFFFF" }}
          className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5"
        >
          <p className="text-xs sm:text-sm font-semibold text-slate-500 border-b border-slate-100 pb-3">
            {data.subtitle}
          </p>

          {data.renderBody()}
        </div>

        {/* PIED DE PAGE FIXE */}
        <div
          style={{ backgroundColor: "#FFFFFF" }}
          className="px-5 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0"
        >
          <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600" />
            Tosunga Ye • Plateforme Solidaire RDC
          </span>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {onNavigateToCauses && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToCauses();
                }}
                className="flex-1 sm:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Heart size={14} /> Voir les cagnottes
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

