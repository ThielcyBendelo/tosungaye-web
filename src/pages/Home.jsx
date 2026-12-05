import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CAMPAIGNS_DATA } from "../data/campaignsData";
import FAQSection from "../components/FAQSection";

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

import img0 from "../assets/img0.jpg";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";


const HERO_IMAGES = [
  { id: 0, src: img0, alt: "Tosunga Ye RDC - Campagne 1" },
  { id: 1, src: img1, alt: "Tosunga Ye RDC - Campagne 2" },
  { id: 2, src: img2, alt: "Tosunga Ye RDC - Campagne 3" },
  { id: 3, src: img3, alt: "Tosunga Ye RDC - Campagne 4" },
  { id: 4, src: img4, alt: "Tosunga Ye RDC - Campagne 5" },
  { id: 5, src: img5, alt: "Tosunga Ye RDC - Campagne 6" },
];

// Composant compteur animé (placé EN DEHORS de Home)
function AnimatedStat({ target, suffix = "", duration = 1200 }) {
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

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const FEATURED_CAMPAIGNS = CAMPAIGNS_DATA.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeImage = HERO_IMAGES[currentSlide];

  return (
    <div className="bg-tosunga-white text-tosunga-black">
         {/* HERO SECTION RIPPLEGRID + AFFICHES PURES SANS BARRE NI BOUTONS */}
      <section className="relative w-full bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800">
        {/* 1. ARRIÈRE-PLAN RIPPLEGRID PRO & MODERNE */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(5, 150, 105, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.22) 1px, transparent 1px)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(5, 150, 105, 0.25), transparent 70%)",
          }}
        />
        {/* Ondes circulaires animées */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border-2 border-tosunga-green/35 animate-ripple-1 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border-2 border-tosunga-green/25 animate-ripple-2 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border-2 border-tosunga-green/15 animate-ripple-3 pointer-events-none" />

        {/* 2. AFFICHE EN TAILLE NATURELLE AU-DESSUS DU RIPPLEGRID */}
        <div className="relative z-10 w-full flex justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeImage.id}
              src={activeImage.src}
              alt={activeImage.alt}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="block w-full h-auto max-h-[88vh] object-contain mx-auto"
            />
          </AnimatePresence>
        </div>
      </section>

      <section className="relative bg-white overflow-hidden py-7 sm:py-14 pb-10 sm:pb-16">
      
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* En-tête de section compacté */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 sm:mb-8 gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-tosunga-green font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-tosunga-green animate-pulse" />
                Urgences en cours
              </span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-tosunga-black mt-0.5 leading-tight">
                Ils ont besoin de votre solidarité
              </h2>
            </div>

            {/* Bouton "Voir toutes les cagnottes" compact */}
            <Link
              to="/cagnottes"
              className="group/btn inline-flex items-center gap-2 bg-tosunga-white hover:bg-tosunga-black text-tosunga-black hover:text-tosunga-white border border-tosunga-black px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold shadow-sm hover:shadow-md transition-all duration-300"
            >
              <span>Voir toutes les cagnottes</span>
              <span className="bg-tosunga-green text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                RDC
              </span>
              <ArrowRight
                size={14}
                className="text-tosunga-green group-hover/btn:text-white group-hover/btn:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </div>

          {/* Conteneur des cartes : Plein écran bord à bord et collées sans espace sur Mobile (-mx-4 gap-0 divide-y-4) */}
          <div className="-mx-4 sm:mx-0 grid grid-cols-1 md:grid-cols-3 gap-0 sm:gap-5 lg:gap-6 divide-y-4 divide-neutral-200 sm:divide-y-0 border-y sm:border-y-0 border-neutral-200">
            {FEATURED_CAMPAIGNS.map((item) => {
              const progress = Math.min(
                Math.round((item.currentAmount / item.targetAmount) * 100),
                100
              );

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35 }}
                  className="group relative bg-tosunga-white rounded-none sm:rounded-2xl sm:border sm:border-neutral-200/90 overflow-hidden sm:shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between m-0"
                >
                  <div>
                    {/* Image compacte */}
                    <Link
                      to={`/cagnottes/${item.id}`}
                      state={{ campaign: item }}
                      className="block relative h-44 sm:h-44 lg:h-48 overflow-hidden bg-neutral-900"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25 pointer-events-none" />

                      {/* Badge Catégorie & Ville compact */}
                      <span className="absolute top-2.5 left-2.5 bg-tosunga-black/85 backdrop-blur-md text-tosunga-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/10">
                        {item.category} • {item.city}
                      </span>

                      {/* Badge Vérifié compact */}
                      {item.isVerified && (
                        <span className="absolute top-2.5 right-2.5 bg-tosunga-green text-tosunga-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                          <ShieldCheck size={11} /> Vérifié
                        </span>
                      )}

                      {/* Temps restant compact */}
                      {item.daysLeft && (
                        <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold text-white/95 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded">
                          ⏳ {item.daysLeft}j restants
                        </span>
                      )}
                    </Link>

                    {/* Corps de la carte ultra-compact */}
                    <div className="p-3.5 sm:p-4">
                      <Link
                        to={`/cagnottes/${item.id}`}
                        state={{ campaign: item }}
                      >
                        <h3 className="font-bold text-sm sm:text-[15px] text-tosunga-black line-clamp-2 min-h-[38px] leading-snug mb-2.5 group-hover:text-tosunga-green transition-colors">
                          {item.title}
                        </h3>
                      </Link>

                      {/* Barre de progression fine */}
                      <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden mb-2 border border-neutral-200/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          className="h-full bg-tosunga-green rounded-full"
                        />
                      </div>

                      {/* Montants récoltés vs objectif */}
                      <div className="flex justify-between items-baseline">
                        <div>
                          <span className="font-extrabold text-xs sm:text-sm text-tosunga-black">
                            {item.currentAmount.toLocaleString()} {item.currency}
                          </span>
                          <span className="text-[10px] text-neutral-500 ml-1">
                            / {item.targetAmount.toLocaleString()} {item.currency}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-tosunga-green bg-tosunga-green/10 px-1.5 py-0.5 rounded">
                          {progress}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pied de carte compact avec bouton d'action */}
                  <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-0">
                    <Link
                      to={`/cagnottes/${item.id}`}
                      state={{ campaign: item }}
                      className="w-full py-2.5 px-3 rounded-xl bg-tosunga-black hover:bg-tosunga-green text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Soutenir cette cause</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>


      {/* 4. APPEL INVESTISSEURS & PARTENAIRES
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
      </section> */}
      <FAQSection />
    </div>
  );
}

