import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CAMPAIGNS_DATA } from "../data/campaignsData";

import {
  Heart,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  Building2,
  TrendingUp,
  MapPin,
  Clock,
} from "lucide-react";

// Importation de vos images locales depuis le dossier assets
import santeImg from "../assets/sante.jpeg";
import educationImg from "../assets/education.jpeg";
import urgenceImg from "../assets/urgence.jpeg";
import entrepreneuriatImg from "../assets/entrepreunariat.jpeg";

const HERO_SLIDES = [
  {
    id: "sante",
    image: santeImg,
    badge: "Santé & Soins Vitaux",
    title: "Sauver des vies par un accès rapide aux soins",
    description:
      "Financement direct des interventions chirurgicales, maternités et traitements urgents auprès des hôpitaux partenaires en RDC.",
  },
  {
    id: "education",
    image: educationImg,
    badge: "Éducation & Avenir",
    title: "Garantir la scolarité de chaque enfant",
    description:
      "Prise en charge des frais scolaires, fournitures et bourses d'études versés directement aux écoles et universités.",
  },
  {
    id: "urgence",
    image: urgenceImg,
    badge: "Urgence Humanitaire",
    title: "Une réponse immédiate face aux sinistres",
    description:
      "Assistance alimentaire, relogement et secours d'urgence pour les familles touchées par des catastrophes ou crises soudaines.",
  },
  {
    id: "entrepreneuriat",
    image: entrepreneuriatImg,
    badge: "Entrepreneuriat & Autonomie",
    title: "Propulser les petits métiers et artisans locaux",
    description:
      "Micro-financement solidaire pour aider les jeunes et les mères de famille congolaises à lancer une activité génératrice de revenus.",
  },
];

const FEATURED_CAMPAIGNS = [
  {
    id: 1,
    title: "Opération chirurgicale urgente pour maman Béatrice à Kalamu",
    category: "Santé",
    city: "Kinshasa",
    imageUrl: santeImg,
    currentAmount: 1850,
    targetAmount: 2500,
    currency: "$",
    isVerified: true,
    daysLeft: 5,
  },
  {
    id: 2,
    title: "Frais scolaires et fournitures pour 15 orphelins à Lubumbashi",
    category: "Éducation",
    city: "Lubumbashi",
    imageUrl: educationImg,
    currentAmount: 900,
    targetAmount: 1200,
    currency: "$",
    isVerified: true,
    daysLeft: 12,
  },
  {
    id: 3,
    title: "Aide alimentaire et abris d'urgence après les inondations",
    category: "Urgence",
    city: "Kinshasa",
    imageUrl: urgenceImg,
    currentAmount: 3100,
    targetAmount: 4000,
    currency: "$",
    isVerified: true,
    daysLeft: 3,
  },
];


export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  // À l'intérieur de votre composant Home (ou juste au-dessus), prenez les 3 premières urgences :
  const FEATURED_CAMPAIGNS = CAMPAIGNS_DATA.slice(0, 3);

  // Défilement automatique toutes les 5 secondes (sans boutons)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // DOIT être placé À L'INTÉRIEUR de Home(), après useState
  const activeData = HERO_SLIDES[currentSlide];

  function AnimatedStat({ target, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.span
      onViewportEnter={() => {
        if (hasAnimated) return;
        setHasAnimated(true);
        let start = 0;
        const stepTime = Math.max(Math.floor(duration / target), 25);
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start >= target) clearInterval(timer);
        }, stepTime);
      }}
      viewport={{ once: true, amount: 0.5 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
}


  return (
    <div className="bg-tosunga-white text-tosunga-black">
      {/* <Navbar /> */}
      <section className="relative min-h-screen flex items-center bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800">
      {/* Arrière-plan RippleGrid animé */}
      <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(5,150,105,0.18),transparent_60%)] pointer-events-none" />

      {/* Ondes circulaires concentrées derrière le contenu */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/30 animate-ripple-1 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/20 animate-ripple-2 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/10 animate-ripple-3 pointer-events-none" />

       {/* Conteneur : zéro padding sur mobile pour le plein écran, remonté (lg:pt-8 lg:pb-10) sur desktop */}
  <div className="relative z-10 w-full max-w-7xl mx-auto px-0 lg:px-8 py-0 lg:pt-8 lg:pb-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-center">
          {/* Colonne Gauche : Textes avec apparition en cascade (7 colonnes) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="hidden lg:block lg:col-span-7 space-y-6"
          >
            {/* Badge officiel */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="inline-flex items-center gap-2 bg-neutral-900/90 backdrop-blur-sm border border-tosunga-green/30 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-tosunga-green uppercase tracking-wider shadow-sm"
            >
              <ShieldCheck size={15} /> Plateforme Solidaire Officielle • RDC
            </motion.div>

             {/* Titre principal réduit pour tout voir au premier coup d'œil */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
          }}
          className="font-serif text-3xl lg:text-[42px] font-bold leading-[1.15] tracking-tight"
        >
          Ensemble, tendons la main à ceux qui{" "}
          <span className="relative inline-block text-tosunga-green">
            souffrent.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
              className="absolute left-0 -bottom-1 w-full h-1 bg-tosunga-green rounded-full origin-left"
            />
          </span>
        </motion.h1>

        {/* Sous-titre légèrement compacté */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="text-neutral-300 text-base leading-relaxed max-w-xl"
        >
          <strong className="text-tosunga-white">Tosunga Ye</strong> permet à chaque Congolais en détresse de publier son besoin vérifié et de recevoir l'aide financière du Congo et de la diaspora via{" "}
          <strong className="text-tosunga-green">Mobile Money</strong> et carte bancaire.
        </motion.p>

        {/* Boutons d'action légèrement plus compacts (py-3) */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
          }}
          className="flex flex-row gap-3 pt-1"
        >
          <Link
            to="/cagnottes"
            className="group bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-tosunga-green/25 hover:-translate-y-0.5 text-sm"
          >
            <Heart size={18} className="group-hover:scale-110 transition-transform" />
            <span>Faire un don maintenant</span>
          </Link>
          <Link
            to="/demander-aide"
            className="group bg-tosunga-white hover:bg-neutral-100 text-tosunga-black font-extrabold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 text-sm"
          >
            <span>Demander de l'aide</span>
            <ArrowRight size={17} className="text-tosunga-green group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>

          {/* Colonne Droite : Carte Visuelle Plein Cadre sans boutons (5 colonnes) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5"
          >
           <div className="relative h-[calc(100vh-64px)] lg:h-[440px] w-full rounded-none lg:rounded-3xl overflow-hidden border-0 lg:border lg:border-neutral-800 shadow-2xl bg-neutral-900"> 
              {/* Image en plein écran dans la carte avec transition douce */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeData.id}
                  src={activeData.image}
                  alt={activeData.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Dégradé sombre en bas pour garantir le contraste du texte */}
              <div className="absolute inset-0 bg-gradient-to-t from-tosunga-black via-tosunga-black/60 to-transparent pointer-events-none" />

              {/* Barre de progression discrète en haut de la carte */}
              <div className="absolute top-4 left-4 right-4 z-20 flex gap-1.5">
                {HERO_SLIDES.map((slide, index) => (
                  <div
                    key={slide.id}
                    className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden"
                  >
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width:
                          index === currentSlide
                            ? "100%"
                            : index < currentSlide
                            ? "100%"
                            : "0%",
                      }}
                      transition={{
                        duration: index === currentSlide ? 5 : 0.3,
                        ease: "linear",
                      }}
                      className="h-full bg-tosunga-green"
                    />
                  </div>
                ))}
              </div>

              {/* Contenu textuel (Badge + Titre + Description) sans aucun bouton */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeData.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45 }}
                    className="space-y-2.5"
                  >
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-tosunga-green bg-tosunga-black/80 backdrop-blur-md border border-tosunga-green/40 px-3 py-1 rounded-full">
                      {activeData.badge}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-tosunga-white leading-snug">
                      {activeData.title}
                    </h2>
                    <p className="text-neutral-200 text-sm sm:text-base leading-relaxed">
                      {activeData.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>

       {/* 2. BANDEAU CHIFFRES CLÉS PRO (Compteurs Automatiques & Design Carte) */}
      <section className="relative bg-tosunga-white border-b border-neutral-200/80 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: ShieldCheck,
                value: 100,
                suffix: "%",
                label: "Dossiers audités",
                sublabel: "Vérification KYC & preuves",
                accent: "text-tosunga-black",
                iconBg: "bg-neutral-900 text-tosunga-white",
              },
              {
                icon: Smartphone,
                value: 4,
                suffix: " Opérateurs",
                label: "Mobile Money + Visa",
                sublabel: "M-Pesa, Airtel, Orange, Afrimoney",
                accent: "text-tosunga-green",
                iconBg: "bg-tosunga-green/10 text-tosunga-green",
              },
              {
                icon: MapPin,
                value: 26,
                suffix: " Provinces",
                label: "Couverture nationale RDC",
                sublabel: "De Kinshasa à Lubumbashi & Goma",
                accent: "text-tosunga-black",
                iconBg: "bg-neutral-900 text-tosunga-white",
              },
              {
                icon: Clock,
                value: 24,
                suffix: "h",
                label: "Délai moyen de validation",
                sublabel: "Traitement rapide des urgences",
                accent: "text-tosunga-green",
                iconBg: "bg-tosunga-green/10 text-tosunga-green",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative bg-neutral-50/80 hover:bg-tosunga-white border border-neutral-200/80 hover:border-tosunga-green/40 rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5"
                >
                  {/* Icône badge */}
                  <div className={`p-2.5 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-105 ${stat.iconBg}`}>
                    <Icon size={20} />
                  </div>

                  {/* Chiffre animé + Libellés */}
                  <div>
                    <p className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${stat.accent}`}>
                      <AnimatedStat target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs font-bold text-tosunga-black uppercase tracking-wide mt-0.5">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5 hidden sm:block">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>


           {/* 3. GRILLE DES CAUSES URGENTES (Plein écran sur Mobile + Grille Pro Desktop) */}
      <section className="relative bg-white overflow-hidden py-10 sm:py-16 pb-14 sm:pb-20">
        {/* 1. Grille quadrillée verte bien visible sur fond blanc */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(5, 150, 105, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.14) 1px, transparent 1px)",
          }}
        />

        {/* 2. Halo lumineux vert doux */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(5, 150, 105, 0.12), transparent 70%)",
          }}
        />

        {/* 3. Ondes circulaires (Ripple) */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 border-emerald-500/25 animate-ripple-1 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 border-emerald-500/20 animate-ripple-2 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 border-emerald-500/15 animate-ripple-3 pointer-events-none" />

        {/* Conteneur principal centré au-dessus de la grille (z-10) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* En-tête de section avec bouton Cagnottes modernisé */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-tosunga-green font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-tosunga-green animate-pulse" />
                Urgences en cours
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-tosunga-black mt-1">
                Ils ont besoin de votre solidarité
              </h2>
            </div>

            {/* Bouton "Voir toutes les cagnottes" amélioré */}
            <Link
              to="/cagnottes"
              className="group/btn inline-flex items-center gap-2.5 bg-tosunga-white hover:bg-tosunga-black text-tosunga-black hover:text-tosunga-white border-2 border-tosunga-black px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md transition-all duration-300"
            >
              <span>Voir toutes les cagnottes</span>
              <span className="bg-tosunga-green text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                RDC
              </span>
              <ArrowRight
                size={16}
                className="text-tosunga-green group-hover/btn:text-white group-hover/btn:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </div>

          {/* Conteneur des cartes : Plein écran bord à bord sur Mobile (-mx-4), 3 colonnes sur Desktop */}
          <div className="-mx-4 sm:mx-0 grid grid-cols-1 md:grid-cols-3 gap-0 sm:gap-6 lg:gap-7">
            {FEATURED_CAMPAIGNS.map((item) => {
              const progress = Math.min(
                Math.round((item.currentAmount / item.targetAmount) * 100),
                100
              );

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="group relative bg-tosunga-white rounded-none sm:rounded-3xl border-y sm:border border-neutral-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between mb-6 sm:mb-0 last:mb-2"
                >
                  <div>
                    {/* Image cliquable avec transmission des données vers CampaignDetailPage */}
                    <Link
                      to={`/cagnottes/${item.id}`}
                      state={{ campaign: item }}
                      className="block relative h-56 sm:h-48 lg:h-52 overflow-hidden bg-neutral-900"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Dégradé subtil en haut et en bas pour faire ressortir les badges */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none" />

                      {/* Badge Catégorie & Ville */}
                      <span className="absolute top-3 left-3 bg-tosunga-black/85 backdrop-blur-md text-tosunga-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/10">
                        {item.category} • {item.city}
                      </span>

                      {/* Badge Vérifié */}
                      {item.isVerified && (
                        <span className="absolute top-3 right-3 bg-tosunga-green text-tosunga-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                          <ShieldCheck size={13} /> Vérifié
                        </span>
                      )}

                      {/* Temps restant affiché en bas de l'image */}
                      {item.daysLeft && (
                        <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-white/95 bg-black/55 backdrop-blur-sm px-2.5 py-0.5 rounded-md">
                          ⏳ {item.daysLeft} jours restants
                        </span>
                      )}
                    </Link>

                    {/* Corps de la carte compacté */}
                    <div className="p-4 sm:p-5">
                      <Link
                        to={`/cagnottes/${item.id}`}
                        state={{ campaign: item }}
                      >
                        <h3 className="font-bold text-base sm:text-[15px] lg:text-base text-tosunga-black line-clamp-2 min-h-[44px] leading-snug mb-3 group-hover:text-tosunga-green transition-colors">
                          {item.title}
                        </h3>
                      </Link>

                      {/* Barre de progression visuelle */}
                      <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden mb-2 border border-neutral-200/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-tosunga-green rounded-full"
                        />
                      </div>

                      {/* Montants récoltés vs objectif */}
                      <div className="flex justify-between items-baseline text-sm">
                        <div>
                          <span className="font-extrabold text-sm sm:text-base text-tosunga-black">
                            {item.currentAmount.toLocaleString()} {item.currency}
                          </span>
                          <span className="text-[11px] text-neutral-500 ml-1">
                            récoltés
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-tosunga-green bg-tosunga-green/10 px-2 py-0.5 rounded-md">
                          {progress}% sur {item.targetAmount.toLocaleString()}{" "}
                          {item.currency}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pied de carte : Bouton d'action relié avec les données de la cagnotte */}
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                    <Link
                      to={`/cagnottes/${item.id}`}
                      state={{ campaign: item }}
                      className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-2.5 sm:py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-sm hover:shadow-md text-xs sm:text-sm"
                    >
                      <Heart size={16} className="shrink-0" />
                      <span>Soutenir cette cause</span>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bouton secondaire mobile en bas de grille pour explorer toutes les cagnottes */}
          <div className="mt-6 sm:hidden">
            <Link
              to="/cagnottes"
              className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-white font-extrabold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm shadow-md transition-colors"
            >
              <span>Explorer toutes les urgences en RDC</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>


      {/* 4. APPEL INVESTISSEURS & PARTENAIRES */}
      <section className="bg-neutral-100 py-16 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-tosunga-white px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-bold text-tosunga-black">
            <TrendingUp size={16} className="text-tosunga-green" /> Startup FinTech & Impact Social RDC
          </div>
          <h2 className="font-serif text-3xl font-bold text-tosunga-black">
            Investissez dans l'infrastructure de la solidarité au Congo
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Tosunga Ye est une structure légalement enregistrée en RDC avec un modèle économique pérenne basé sur des micro-commissions transparentes et une intégration Mobile Money native.
          </p>
          <div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold px-8 py-3.5 rounded-xl transition-colors"
            >
              Contacter l'équipe fondatrice <ArrowRight size={18} className="text-tosunga-green" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

