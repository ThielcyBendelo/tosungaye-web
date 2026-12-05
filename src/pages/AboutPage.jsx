import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FAQSection from "../components/FAQSection";
import {
  ShieldCheck,
  Globe,
  HeartHandshake,
  Target,
  Eye,
  Building2,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Lock,
  Heart,
  Mail,
  ChevronRight,
} from "lucide-react";

// Importation des images locales depuis votre dossier src/assets/ (à remplacer par vos portraits plus tard)
import member1Img from "../assets/sante.jpeg";
import member2Img from "../assets/transparence.jpeg";
import member3Img from "../assets/developpement.jpeg";
import member4Img from "../assets/soutien.jpeg";

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Thielcy Bendelo",
    role: "Fondateur & Directeur Exécutif",
    location: "Kinshasa, RDC",
    bio: "Initiateur de Tosunga Ye, engagé pour la transparence financière et l'inclusion solidaire par la technologie.",
    image: member1Img,
    linkedin: "#",
    email: "contact@tosungaye.cd",
  },
  {
    id: 2,
    name: "Grace Mbuyi",
    role: "Responsable Audit & Vérification KYC",
    location: "Kinshasa, RDC",
    bio: "Supervise la validation des dossiers médicaux, scolaires et humanitaires avant chaque mise en ligne.",
    image: member2Img,
    linkedin: "#",
    email: "audit@tosungaye.cd",
  },
  {
    id: 3,
    name: "Patrick Kabongo",
    role: "Directeur Technique & Mobile Money",
    location: "Lubumbashi, RDC",
    bio: "Architecte des passerelles de paiement sécurisées M-Pesa, Airtel Money, Orange Money et cartes internationales.",
    image: member3Img,
    linkedin: "#",
    email: "tech@tosungaye.cd",
  },
  {
    id: 4,
    name: "Sarah Mwamba",
    role: "Coordinatrice Terrain & Partenariats ONG",
    location: "Goma, Nord-Kivu",
    bio: "Assure le lien direct avec les hôpitaux, écoles et associations partenaires dans les 26 provinces.",
    image: member4Img,
    linkedin: "#",
    email: "terrain@tosungaye.cd",
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    badge: "Conformité & Légalité",
    title: "Structure légale enregistrée en RDC",
    description:
      "Tosunga Ye opère sous un cadre juridique officiel en République Démocratique du Congo, garantissant une gouvernance rigoureuse et la conformité avec les opérateurs financiers agréés.",
  },
  {
    icon: Globe,
    badge: "Portée Internationale",
    title: "Un pont direct avec la Diaspora",
    description:
      "Depuis Kinshasa jusqu'en Europe, en Amérique du Nord ou en Asie, chacun peut soutenir une cause vérifiée au Congo en quelques secondes par carte bancaire ou Mobile Money.",
  },
  {
    icon: HeartHandshake,
    badge: "Preuve d'Impact",
    title: "Traçabilité et paiement direct",
    description:
      "Chaque campagne clôturée publie son bilan financier et le reçu officiel du versement effectué directement à l'hôpital, à l'école ou au fournisseur.",
  },
];

const VALUES = [
  {
    icon: Lock,
    title: "Zéro tolérance à la fraude",
    text: "Aucun appel aux dons n'est publié sans vérification physique ou documentaire préalable par nos équipes.",
  },
  {
    icon: Eye,
    title: "Transparence radicale",
    text: "Les frais de plateforme (5 %) et opérateurs (~3.5 %) sont affichés clairement avant chaque paiement, sans rien prélever sur l'objectif du bénéficiaire.",
  },
  {
    icon: Smartphone,
    title: "Inclusion financière mobile",
    text: "Intégration native des portefeuilles M-Pesa, Airtel Money, Orange Money et Afrimoney pour toucher les 26 provinces de la RDC.",
  },
  {
    icon: Building2,
    title: "Partenariats de terrain",
    text: "Collaboration directe avec les centres hospitaliers, établissements scolaires et associations locales pour accélérer la prise en charge.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-tosunga-white text-tosunga-black">
            {/* 1. HERO SECTION RIPPLEGRID (Compact Mobile + Desktop Pro) */}
      <section className="relative bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800">
        {/* Grille + Ondes animées */}
        <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(5,150,105,0.18),transparent_60%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full border border-tosunga-green/25 animate-ripple-1 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full border border-tosunga-green/15 animate-ripple-2 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-7 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-2.5 sm:space-y-4"
          >
            <span className="inline-flex items-center gap-1.5 bg-neutral-900 border border-tosunga-green/30 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-tosunga-green uppercase tracking-wider">
              Notre identité & Mission • RDC
            </span>

            <h1 className="font-serif text-xl sm:text-4xl lg:text-[42px] font-bold leading-snug sm:leading-tight">
              Tosunga Ye : La technologie au service de{" "}
              <span className="text-tosunga-green">l'entraide congolaise.</span>
            </h1>

            <p className="text-neutral-300 text-xs sm:text-base leading-relaxed">
              En lingala, <strong className="text-tosunga-white">« Tosunga Ye »</strong> signifie{" "}
              <em className="text-tosunga-green font-semibold">« Aidons-le / Aidons-la »</em>. Née d'une réalité quotidienne en République Démocratique du Congo, notre startup bâtit l'infrastructure numérique de confiance pour répondre aux urgences vitales.
            </p>
          </motion.div>
        </div>
      </section>

           {/* 2. NOTRE HISTOIRE & VISION (Ultra-compact & cartes collées sur Mobile) */}
      <section className="py-6 sm:py-14 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-2.5 sm:space-y-4"
          >
            <span className="text-tosunga-green font-bold text-[10px] sm:text-xs uppercase tracking-wider">
              Pourquoi nous existons
            </span>
            <h2 className="font-serif text-lg sm:text-3xl font-bold text-tosunga-black leading-snug">
              Transformer la générosité spontanée en impact structuré et vérifiable
            </h2>
            <p className="text-neutral-700 leading-relaxed text-xs sm:text-sm">
              Chaque jour en RDC, des familles font face à des urgences médicales, des ruptures de scolarité ou des sinistres imprévus. Jusqu'ici, les appels à l'aide circulaient de manière informelle sur les réseaux sociaux, freinés par la méfiance des donateurs et la difficulté de transférer des fonds depuis l'étranger vers les opérateurs locaux.
            </p>
            <p className="text-neutral-700 leading-relaxed text-xs sm:text-sm">
              <strong>Tosunga Ye</strong> résout ce double défi en combinant un <strong>audit humain rigoureux</strong> des dossiers avec une <strong>passerelle de paiement unifiée</strong> (Mobile Money RDC + Cartes internationales).
            </p>
          </motion.div>

          {/* Encart Mission / Vision : Collés bord à bord sans espace sur mobile (-mx-3 gap-0) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="-mx-3 sm:mx-0 lg:col-span-5 flex flex-col gap-0 sm:gap-4"
          >
            <div className="bg-tosunga-black text-tosunga-white px-4 py-3.5 sm:p-5 rounded-none sm:rounded-2xl border-y sm:border border-neutral-800 space-y-1.5 sm:space-y-2.5 sm:shadow-md m-0">
              <div className="flex items-center gap-2 text-tosunga-green font-bold text-xs sm:text-sm uppercase tracking-wider">
                <Target size={16} /> Notre Mission
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Offrir à chaque Congolais en situation de détresse un accès digne, rapide et transparent à la solidarité nationale et internationale.
              </p>
            </div>

            <div className="bg-tosunga-greenLight px-4 py-3.5 sm:p-5 rounded-none sm:rounded-2xl border-b sm:border border-tosunga-green/25 space-y-1.5 sm:space-y-2.5 m-0">
              <div className="flex items-center gap-2 text-tosunga-green font-bold text-xs sm:text-sm uppercase tracking-wider">
                <Eye size={16} /> Notre Vision 2030
              </div>
              <p className="text-xs sm:text-sm text-tosunga-black leading-relaxed">
                Devenir la référence de la FinTech solidaire en Afrique centrale en connectant hôpitaux, écoles, donateurs et institutions autour d'un standard de confiance numérique.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


            {/* 3. LES 3 PILIERS FONDATEURS (Ultra-compact & collé sur Mobile + Grille Desktop) */}
      <section className="py-6 sm:py-14 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-2xl mx-auto mb-3.5 sm:mb-10">
            <span className="text-tosunga-green font-bold text-[10px] sm:text-xs uppercase tracking-wider">
              Nos fondations
            </span>
            <h2 className="font-serif text-lg sm:text-3xl font-bold text-tosunga-black mt-0.5 leading-tight">
              Trois piliers pour une confiance absolue
            </h2>
          </div>

          {/* Liste collée bord à bord sans espace sur mobile (-mx-3) */}
          <div className="-mx-3 sm:mx-0 flex flex-col md:grid md:grid-cols-3 gap-0 md:gap-5 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200 bg-tosunga-white md:bg-transparent">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="bg-tosunga-white px-3.5 py-3 sm:p-6 rounded-none md:rounded-2xl md:border md:border-neutral-200 hover:border-tosunga-green md:shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-2.5 sm:space-y-4 m-0"
                >
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-tosunga-black text-tosunga-green flex items-center justify-center shrink-0">
                        <Icon size={18} className="sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold bg-tosunga-greenLight text-tosunga-green px-2.5 py-0.5 rounded-full">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-tosunga-black leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-neutral-100 flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-tosunga-green">
                    <CheckCircle2 size={13} /> Standard Tosunga Ye
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

            {/* 4. VALEURS & ENGAGEMENTS TERRAIN (Ultra-compact & collé sur Mobile) */}
      <section className="py-5 sm:py-14 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="mb-3 sm:mb-8">
            <span className="text-tosunga-green font-bold text-[10px] sm:text-xs uppercase tracking-wider">
              Gouvernance & Éthique
            </span>
            <h2 className="font-serif text-lg sm:text-3xl font-bold text-tosunga-black mt-0.5 leading-tight">
              Ce qui nous distingue sur le terrain
            </h2>
          </div>

          {/* Liste collée bord à bord sans espace sur mobile (-mx-3) */}
          <div className="-mx-3 sm:mx-0 flex flex-col sm:grid sm:grid-cols-2 gap-0 sm:gap-5 divide-y divide-neutral-200 sm:divide-y-0 border-y sm:border-y-0 border-neutral-200 bg-tosunga-white sm:bg-transparent">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="px-3.5 py-2.5 sm:p-5 rounded-none sm:rounded-2xl sm:border sm:border-neutral-200 bg-tosunga-white hover:bg-neutral-50 flex items-center sm:items-start gap-2.5 sm:gap-4 transition-colors m-0"
                >
                  <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-tosunga-greenLight text-tosunga-green shrink-0">
                    <Icon size={16} className="sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[13px] sm:text-[15px] text-tosunga-black leading-tight">
                      {val.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5 leading-snug">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. APPEL À L'ACTION FINAL (Donateurs, Bénéficiaires & Investisseurs)
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-tosunga-black text-tosunga-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-tosunga-grid opacity-50 pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-2">
            <span className="text-xs font-bold text-tosunga-green uppercase tracking-wider">
              Rejoignez le mouvement
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Construisons ensemble l'avenir de l'entraide en RDC
            </h2>
            <p className="text-neutral-400 text-sm">
              Que vous souhaitiez soutenir une famille, soumettre un dossier ou investir dans notre infrastructure technologique, notre équipe est à votre écoute.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
            <Link
              to="/cagnottes"
              className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 text-sm transition-colors"
            >
              <Heart size={17} /> Soutenir une cause
            </Link>
            <Link
              to="/contact"
              className="bg-tosunga-white hover:bg-neutral-100 text-tosunga-black font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 text-sm transition-colors"
            >
              Espace Investisseurs <ArrowRight size={17} className="text-tosunga-green" />
            </Link>
          </div>
        </div>
      </section> */}
      <FAQSection />
    </div>
  );
}
   