import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Heart,
  Users,
  Rocket,
  LifeBuoy,
  Cpu,
  Sparkles,
  FileCheck2,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

// Importation de vos 8 images depuis le dossier assets (orthographe exacte respectée)
import soutienImg from "../assets/soutien.jpeg";
import financementImg from "../assets/financement.jpeg";
import accompagnementImg from "../assets/accompagnement.jpeg";
import assistanceImg from "../assets/assistance.jpeg";
import developpementImg from "../assets/developpement.jpeg";
import autonomisationImg from "../assets/autonomisation.jpeg";
import transparenceImg from "../assets/transparence.jpeg";
import bourseImg from "../assets/bourse.jpeg";

const SERVICES_DATA = [
  {
    id: "financement",
    pole: "Économie & Tech",
    title: "Financement participatif",
    subtitle: "Collecte de fonds ouverte au Congo et à la diaspora",
    description:
      "Créez une cagnotte vérifiée en quelques minutes et recevez des contributions sécurisées via M-Pesa, Airtel Money, Orange Money, Afrimoney et cartes bancaires internationales.",
    image: financementImg,
    icon: Heart,
    highlights: ["Dons en CDF & USD", "Push USSD instantané", "Zéro frontière diaspora"],
    ctaText: "Lancer une collecte",
    ctaLink: "/demander-aide",
  },
  {
    id: "assistance",
    pole: "Urgence & Social",
    title: "Assistance humanitaire urgente",
    subtitle: "Réponse rapide face aux détresses vitales",
    description:
      "Mobilisation immédiate pour les urgences médicales, opérations chirurgicales, sinistres et familles en situation de crise aiguë à travers les 26 provinces de la RDC.",
    image: assistanceImg,
    icon: LifeBuoy,
    highlights: ["Validation accélérée 24h", "Paiement direct hôpitaux", "Relais d'urgence"],
    ctaText: "Voir les urgences",
    ctaLink: "/cagnottes",
  },
  {
    id: "soutien",
    pole: "Urgence & Social",
    title: "Soutien aux projets communautaires",
    subtitle: "Construire ensemble des infrastructures locales durables",
    description:
      "Financement collectif pour les initiatives de quartier : forage de puits d'eau potable, réhabilitation d'écoles, centres de santé communautaires et assainissement.",
    image: soutienImg,
    icon: Users,
    highlights: ["Impact collectif mesurable", "Suivi par étape", "Comités locaux validés"],
    ctaText: "Soutenir un projet",
    ctaLink: "/cagnottes",
  },
  {
    id: "transparence",
    pole: "Confiance",
    title: "Transparence et suivi des dons",
    subtitle: "Traçabilité totale du premier franc jusqu'au bénéficiaire",
    description:
      "Chaque dossier est audité (pièce d'identité, devis, facture). Les fonds peuvent être versés directement au prestataire avec publication des reçus et preuves d'impact.",
    image: transparenceImg,
    icon: FileCheck2,
    highlights: ["Audit KYC obligatoire", "Reçus publiés en ligne", "Journal d'impact photo/vidéo"],
    ctaText: "Notre charte d'audit",
    ctaLink: "/cagnottes",
  },
  {
    id: "autonomisation",
    pole: "Économie & Tech",
    title: "Autonomisation des femmes",
    subtitle: "Soutenir l'indépendance financière des femmes congolaises",
    description:
      "Programmes de micro-financement solidaire et d'équipement destinés aux femmes entrepreneures, commerçantes, agricultrices et mères cheffes de famille.",
    image: autonomisationImg,
    icon: Sparkles,
    highlights: ["Fonds de démarrage", "Équipement d'atelier", "Réseaux d'entraide"],
    ctaText: "Encourager une initiative",
    ctaLink: "/demander-aide",
  },
  {
    id: "bourse",
    pole: "Urgence & Social",
    title: "Bourses d'études et éducation",
    subtitle: "Garantir l'avenir de la jeunesse par le savoir",
    description:
      "Prise en charge directe des frais académiques, minervals scolaires, kits d'études et bourses d'excellence pour les élèves et étudiants brillants en difficulté.",
    image: bourseImg,
    icon: GraduationCap,
    highlights: ["Versement direct à l'école", "Suivi des résultats", "Parrainage annuel"],
    ctaText: "Parrainer un élève",
    ctaLink: "/cagnottes",
  },
  {
    id: "accompagnement",
    pole: "Économie & Tech",
    title: "Accompagnement des startups",
    subtitle: "Propulser les jeunes innovateurs de la RDC",
    description:
      "Mise en relation avec des mentors, structuration de business plan, levée de fonds d'amorçage en crowdfunding et visibilité auprès d'investisseurs engagés.",
    image: accompagnementImg,
    icon: Rocket,
    highlights: ["Mentorat stratégique", "Amorçage participatif", "Mise en réseau"],
    ctaText: "Présenter mon projet",
    ctaLink: "/demander-aide",
  },
  {
    id: "developpement",
    pole: "Économie & Tech",
    title: "Développement des infrastructures numériques",
    subtitle: "Digitaliser l'inclusion financière et solidaire",
    description:
      "Déploiement d'outils technologiques accessibles même en zone à faible connectivité : passerelles Mobile Money, notifications SMS/WhatsApp et portails de gestion pour ONG locales.",
    image: developpementImg,
    icon: Cpu,
    highlights: ["API Mobile Money unifiée", "Mode léger basse consommation", "Outils pour ONG & associations"],
    ctaText: "Devenir partenaire",
    ctaLink: "/contact",
  },
];

const POLES = ["Tous", "Urgence & Social", "Économie & Tech", "Confiance"];

export default function Services() {
  const [selectedPole, setSelectedPole] = useState("Tous");

  const filteredServices =
    selectedPole === "Tous"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.pole === selectedPole);

  return (
    <div className="min-h-screen bg-white text-tosunga-black">
      {/* 1. EN-TÊTE HERO DE LA PAGE SERVICES (Compact & Impactant) */}
      <section className="relative bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800 py-12 sm:py-16">
        <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(5,150,105,0.18),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-neutral-900/90 border border-tosunga-green/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-tosunga-green uppercase tracking-wider mb-4"
          >
            <ShieldCheck size={15} /> Écosystème Solidaire & Technologique • RDC
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-bold leading-tight"
          >
            Des solutions concrètes pour{" "}
            <span className="text-tosunga-green">transformer des vies.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-300 text-sm sm:text-lg mt-4 leading-relaxed"
          >
            De l'urgence médicale au financement des startups et à l'autonomisation des femmes,{" "}
            <strong className="text-white">Tosunga Ye</strong> déploie 8 piliers d'action audités sur l'ensemble du territoire congolais.
          </motion.p>
        </div>
      </section>

      {/* 2. BARRE DE FILTRES PAR PÔLE (Sticky sur mobile et desktop) */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar">
          {POLES.map((pole) => {
            const active = selectedPole === pole;
            return (
                            <button
                key={pole}
                onClick={() => setSelectedPole(pole)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  active
                    ? "bg-tosunga-green text-white shadow-md shadow-tosunga-green/20"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {pole}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. GRILLE DES 8 SERVICES AVEC RIPPLEGRID BLANC & PLEIN ÉCRAN MOBILE */}
      <section className="relative bg-white overflow-hidden py-8 sm:py-16">
        {/* Arrière-plan RippleGrid Blanc */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(5, 150, 105, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.12) 1px, transparent 1px)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, rgba(5, 150, 105, 0.10), transparent 70%)",
          }}
        />

        {/* Conteneur principal : Plein écran bord à bord sur Mobile (-mx-4), grille pro sur Desktop */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="-mx-4 sm:mx-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-6">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-white rounded-none sm:rounded-3xl border-y sm:border border-neutral-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between mb-6 sm:mb-0"
                >
                  <div>
                    {/* Image : Grande hauteur immersive sur mobile (h-64), équilibrée sur desktop (sm:h-48) */}
                    <div className="relative h-64 sm:h-48 overflow-hidden bg-neutral-900">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                      {/* Badge Pôle */}
                      <span className="absolute top-3.5 left-3.5 bg-tosunga-black/85 backdrop-blur-md text-tosunga-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/10">
                        {service.pole}
                      </span>

                      {/* Icône du service en bas à droite de l'image */}
                      <div className="absolute bottom-3.5 right-3.5 p-2.5 rounded-2xl bg-tosunga-green text-white shadow-lg">
                        <Icon size={20} />
                      </div>
                    </div>

                    {/* Corps de la carte */}
                    <div className="p-5 sm:p-5">
                      <h2 className="font-serif text-xl sm:text-lg font-bold text-tosunga-black leading-snug group-hover:text-tosunga-green transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-xs font-semibold text-tosunga-green mt-1 mb-3">
                        {service.subtitle}
                      </p>
                      <p className="text-neutral-600 text-sm sm:text-xs leading-relaxed mb-4">
                        {service.description}
                      </p>

                      {/* Points clés du service */}
                      <ul className="space-y-1.5 border-t border-neutral-100 pt-3">
                        {service.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-xs font-medium text-neutral-700"
                          >
                            <CheckCircle2 size={14} className="text-tosunga-green shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pied de carte : Bouton d'action */}
                  <div className="px-5 pb-6 sm:px-5 sm:pb-5 pt-2">
                    <Link
                      to={service.ctaLink}
                      className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-3 sm:py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-xs sm:text-xs"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BANDEAU FINAL D'APPEL À L'ACTION */}
      <section className="bg-tosunga-black text-tosunga-white py-12 sm:py-16 border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold">
            Vous portez un projet ou traversez une urgence ?
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto">
            Notre équipe d'audit vérifie votre dossier sous 24h pour vous permettre de mobiliser la solidarité nationale et internationale.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <Link
              to="/demander-aide"
              className="bg-tosunga-green hover:bg-tosunga-greenDark text-white font-extrabold px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-all"
            >
              <span>Soumettre un dossier</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/cagnottes"
              className="bg-white hover:bg-neutral-100 text-tosunga-black font-extrabold px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-all"
            >
              <Heart size={18} className="text-tosunga-green" />
              <span>Explorer les cagnottes</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
