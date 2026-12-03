import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
      {/* 1. HERO SECTION RIPPLEGRID (Noir, Vert, Blanc) */}
      <section className="relative bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800">
        {/* Grille + Ondes animées */}
        <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(5,150,105,0.18),transparent_60%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-[520px] h-[520px] rounded-full border border-tosunga-green/25 animate-ripple-1 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-[520px] h-[520px] rounded-full border border-tosunga-green/15 animate-ripple-2 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 bg-neutral-900 border border-tosunga-green/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-tosunga-green uppercase tracking-wider">
              Notre identité & Mission • RDC
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
              Tosunga Ye : La technologie au service de{" "}
              <span className="text-tosunga-green">l'entraide congolaise.</span>
            </h1>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
              En lingala, <strong className="text-tosunga-white">« Tosunga Ye »</strong> signifie{" "}
              <em className="text-tosunga-green font-semibold">« Aidons-le / Aidons-la »</em>. Née d'une réalité quotidienne en République Démocratique du Congo, notre startup bâtit l'infrastructure numérique de confiance pour répondre aux urgences vitales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. NOTRE HISTOIRE & VISION (2 Colonnes) */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
              Pourquoi nous existons
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-tosunga-black leading-snug">
              Transformer la générosité spontanée en impact structuré et vérifiable
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              Chaque jour en RDC, des familles font face à des urgences médicales, des ruptures de scolarité ou des sinistres imprévus. Jusqu'ici, les appels à l'aide circulaient de manière informelle sur les réseaux sociaux, freinés par la méfiance des donateurs et la difficulté de transférer des fonds depuis l'étranger vers les opérateurs locaux.
            </p>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              <strong>Tosunga Ye</strong> résout ce double défi en combinant un <strong>audit humain rigoureux</strong> des dossiers avec une <strong>passerelle de paiement unifiée</strong> (Mobile Money RDC + Cartes internationales).
            </p>
          </motion.div>

          {/* Encart Mission / Vision */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-tosunga-black text-tosunga-white p-6 rounded-3xl border border-neutral-800 space-y-3 shadow-lg">
              <div className="flex items-center gap-2.5 text-tosunga-green font-bold text-sm uppercase tracking-wider">
                <Target size={18} /> Notre Mission
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Offrir à chaque Congolais en situation de détresse un accès digne, rapide et transparent à la solidarité nationale et internationale.
              </p>
            </div>

            <div className="bg-tosunga-greenLight p-6 rounded-3xl border border-tosunga-green/25 space-y-3">
              <div className="flex items-center gap-2.5 text-tosunga-green font-bold text-sm uppercase tracking-wider">
                <Eye size={18} /> Notre Vision 2030
              </div>
              <p className="text-sm text-tosunga-black leading-relaxed">
                Devenir la référence de la FinTech solidaire en Afrique centrale en connectant hôpitaux, écoles, donateurs et institutions autour d'un standard de confiance numérique.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

            {/* SECTION ÉQUIPE (Défilement horizontal plein écran membre après membre sur Mobile + Grille Desktop) */}
      <section className="relative bg-white overflow-hidden py-12 sm:py-20 border-t border-neutral-200/80">
        {/* Arrière-plan RippleGrid Blanc */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(5, 150, 105, 0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.10) 1px, transparent 1px)",
          }}
        />

        {/* En-tête de section */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-tosunga-green font-bold text-xs uppercase tracking-wider">
                <ShieldCheck size={15} /> Gouvernance & Engagement
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-tosunga-black mt-1">
                L'équipe derrière Tosunga Ye
              </h2>
            </div>

            {/* Indicateur de défilement visible uniquement sur mobile */}
            <p className="flex md:hidden items-center gap-1 text-xs font-bold text-tosunga-green animate-pulse">
              <span>Glissez horizontalement</span>
              <ChevronRight size={15} />
            </p>
          </div>
        </div>

        {/* CONTENEUR DES CARTES :
            - Mobile : flex-nowrap + overflow-x-auto + snap-x (1 seule ligne défilante plein écran)
            - Desktop : grid md:grid-cols-2 lg:grid-cols-4 */}
        <div className="relative z-10 max-w-7xl mx-auto px-0 md:px-6 lg:px-8">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth gap-0 md:gap-6 no-scrollbar">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative shrink-0 w-screen md:w-auto h-[80vh] min-h-[500px] md:h-[430px] md:min-h-0 snap-center overflow-hidden rounded-none md:rounded-3xl bg-tosunga-black border-y md:border border-neutral-800 shadow-xl"
              >
                {/* Photo plein cadre du membre */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dégradé sombre en bas pour faire ressortir les informations */}
                <div className="absolute inset-0 bg-gradient-to-t from-tosunga-black via-tosunga-black/65 to-transparent pointer-events-none" />

                {/* Badge Ville / Antenne en haut à gauche */}
                <span className="absolute top-4 left-4 bg-tosunga-black/80 backdrop-blur-md text-tosunga-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/15">
                  📍 {member.location}
                </span>

                {/* Numéro de slide discret sur Mobile (ex: 1 / 4) */}
                <span className="md:hidden absolute top-4 right-4 bg-tosunga-green text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                  {index + 1} / {TEAM_MEMBERS.length}
                </span>

                {/* Contenu textuel superposé en bas de l'image */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-5 text-tosunga-white space-y-2">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-tosunga-green">
                    {member.role}
                  </span>
                  <h3 className="font-serif text-2xl md:text-xl font-bold leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-neutral-200 text-sm md:text-xs leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>

                  {/* Liens de contact pro */}
                  <div className="pt-2 flex items-center gap-2.5">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`LinkedIn de ${member.name}`}
                      className="p-2 rounded-xl bg-white/10 hover:bg-tosunga-green text-white transition-colors"
                    >
                     <Globe size={16} />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Contacter ${member.name}`}
                      className="p-2 rounded-xl bg-white/10 hover:bg-tosunga-green text-white transition-colors"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>


      {/* 3. LES 3 PILIERS FONDATEURS (Cartes améliorées) */}
      <section className="py-16 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
              Nos fondations
            </span>
            <h2 className="font-serif text-3xl font-bold text-tosunga-black mt-1">
              Trois piliers pour une confiance absolue
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-tosunga-white p-7 rounded-3xl border border-neutral-200 hover:border-tosunga-green shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-tosunga-black text-tosunga-green flex items-center justify-center">
                        <Icon size={24} />
                      </div>
                      <span className="text-[11px] font-bold bg-tosunga-greenLight text-tosunga-green px-3 py-1 rounded-full">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-tosunga-black">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-bold text-tosunga-green">
                    <CheckCircle2 size={14} /> Standard Tosunga Ye
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NOS ENGAGEMENTS OPÉRATIONNELS */}
      {/* 4. VALEURS & ENGAGEMENTS TERRAIN */}
      <section className="py-16 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
              Gouvernance & Éthique
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mt-1">
              Ce qui nous distingue sur le terrain
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-6 rounded-3xl border border-neutral-200 bg-tosunga-white hover:bg-neutral-50 flex items-start gap-4 transition-colors shadow-sm"
                >
                  <div className="p-3 rounded-2xl bg-tosunga-greenLight text-tosunga-green shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-tosunga-black">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. APPEL À L'ACTION FINAL (Donateurs, Bénéficiaires & Investisseurs) */}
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
      </section>
    </div>
  );
}
