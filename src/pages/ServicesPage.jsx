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
            {/* EN-TÊTE COMPACT PAGE SERVICES (Mobile App Native + Desktop Pro) */}
      <section className="relative bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800 py-6 sm:py-12">
        <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(5,150,105,0.18),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-3.5 sm:px-6 lg:px-8 text-left sm:text-center">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-1.5 bg-neutral-900/90 border border-tosunga-green/30 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-tosunga-green uppercase tracking-wider mb-2.5 sm:mb-4"
          >
            <ShieldCheck size={13} className="sm:w-[15px] sm:h-[15px]" />
            <span>Écosystème Solidaire & Tech • RDC</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold leading-snug sm:leading-tight"
          >
            Des solutions concrètes pour{" "}
            <span className="text-tosunga-green">transformer des vies.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="text-neutral-300 text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed"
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

            {/* 3. GRILLE DES 8 SERVICES AVEC RIPPLEGRID BLANC & PLEIN ÉCRAN COMPACT MOBILE */}
      <section className="relative bg-white overflow-hidden py-6 sm:py-14">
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

        {/* Conteneur principal : Plein écran bord à bord et collé sur Mobile (-mx-4), grille compacte sur Desktop */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="-mx-4 sm:mx-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-5 divide-y-4 divide-neutral-200 sm:divide-y-0 border-y sm:border-y-0 border-neutral-200">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group bg-white rounded-none sm:rounded-2xl sm:border sm:border-neutral-200/90 overflow-hidden sm:shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between m-0"
                >
                  <div>
                    {/* Image compacte sur mobile (h-44) et desktop (sm:h-40) */}
                    <div className="relative h-44 sm:h-40 overflow-hidden bg-neutral-900">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                      {/* Badge Pôle compact */}
                      <span className="absolute top-2.5 left-2.5 bg-tosunga-black/85 backdrop-blur-md text-tosunga-white text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/10">
                        {service.pole}
                      </span>

                      {/* Icône du service compacte */}
                      <div className="absolute bottom-2.5 right-2.5 p-2 rounded-xl bg-tosunga-green text-white shadow-md">
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Corps de la carte compacté */}
                    <div className="p-3.5 sm:p-4">
                      <h2 className="font-serif text-[15px] sm:text-base font-bold text-tosunga-black leading-snug group-hover:text-tosunga-green transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-[11px] font-semibold text-tosunga-green mt-0.5 mb-2">
                        {service.subtitle}
                      </p>
                      <p className="text-neutral-600 text-xs leading-relaxed mb-3 line-clamp-2">
                        {service.description}
                      </p>

                      {/* Points clés du service compacts */}
                      <ul className="space-y-1 border-t border-neutral-100 pt-2.5">
                        {service.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-700"
                          >
                            <CheckCircle2 size={12} className="text-tosunga-green shrink-0" />
                            <span className="truncate">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pied de carte compact : Bouton d'action */}
                  <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-1">
                    <Link
                      to={service.ctaLink}
                      className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-xs"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>


      {/* 4. BANDEAU FINAL D'APPEL À L'ACTION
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
      </section> */}
    </div>
  );
}
