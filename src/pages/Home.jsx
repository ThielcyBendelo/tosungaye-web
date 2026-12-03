import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
// import Navbar from "../components/Navbar";
import {
  Heart,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  Building2,
  TrendingUp,
} from "lucide-react";

// Données de démonstration (à remplacer par votre appel API GET /api/campaigns)
const FEATURED_CAMPAIGNS = [
  {
    id: "1",
    title: "Intervention chirurgicale urgente pour maman Béatrice à Kinshasa",
    category: "Santé",
    city: "Kinshasa",
    targetAmount: 1500,
    currentAmount: 980,
    currency: "USD",
    imageUrl: "https://unsplash.com",
    isVerified: true,
  },
  {
    id: "2",
    title: "Frais académiques et fournitures pour 15 orphelins à Lubumbashi",
    category: "Éducation",
    city: "Lubumbashi",
    targetAmount: 800,
    currentAmount: 640,
    currency: "USD",
    imageUrl: "https://unsplash.com",
    isVerified: true,
  },
  {
    id: "3",
    title: "Reconstruction du toit d'une famille sinistrée après les pluies à Goma",
    category: "Urgence",
    city: "Goma",
    targetAmount: 1200,
    currentAmount: 450,
    currency: "USD",
    imageUrl: "https://unsplash.com",
    isVerified: true,
  },
];

export default function Home() {
  return (
    <div className="bg-tosunga-white text-tosunga-black">
      {/* <Navbar /> */}
           {/* 1. HERO SECTION (RippleGrid + Transitions Pro + Hauteur Optimisée) */}
      <section className="relative bg-tosunga-black text-tosunga-white overflow-hidden border-b border-neutral-800">
        {/* Arrière-plan RippleGrid animé */}
        <div className="absolute inset-0 bg-tosunga-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(5,150,105,0.16),transparent_60%)] pointer-events-none" />
        
        {/* Ondes circulaires concentrées derrière le contenu */}
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/30 animate-ripple-1 pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/20 animate-ripple-2 pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full border border-tosunga-green/10 animate-ripple-3 pointer-events-none" />

        {/* Conteneur remonté (py-10 lg:py-14) pour tout voir au premier coup d'œil */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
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
              className="lg:col-span-7 space-y-5"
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

              {/* Titre principal */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight"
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

              {/* Sous-titre */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                <strong className="text-tosunga-white">Tosunga Ye</strong> permet à chaque Congolais en détresse de publier son besoin vérifié et de recevoir l'aide financière du Congo et de la diaspora via{" "}
                <strong className="text-tosunga-green">Mobile Money</strong> et carte bancaire.
              </motion.p>

              {/* Boutons d'action remontés et visibles immédiatement */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="flex flex-col sm:flex-row gap-3.5 pt-1"
              >
                <Link
                  to="/cagnottes"
                  className="group bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-tosunga-green/20 hover:-translate-y-0.5"
                >
                  <Heart size={19} className="group-hover:scale-110 transition-transform" />
                  <span>Faire un don maintenant</span>
                </Link>
                <Link
                  to="/demander-aide"
                  className="group bg-tosunga-white hover:bg-neutral-100 text-tosunga-black font-extrabold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  <span>Demander de l'aide</span>
                  <ArrowRight size={18} className="text-tosunga-green group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Colonne Droite : Carte de Confiance Glassmorphism (5 colonnes) */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-5 bg-neutral-900/85 backdrop-blur-md border border-neutral-800 p-6 sm:p-7 rounded-3xl shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3.5">
                <h2 className="text-base sm:text-lg font-bold text-tosunga-white flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-tosunga-green animate-ping" />
                  Garanties & Confiance
                </h2>
                <span className="text-[11px] font-bold text-tosunga-green bg-tosunga-green/10 px-2.5 py-0.5 rounded-full">
                  Audit RDC
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: CheckCircle2,
                    title: "100% des dossiers vérifiés",
                    desc: "Facture d'hôpital et pièce d'identité auditées avant publication.",
                  },
                  {
                    icon: Building2,
                    title: "Paiement direct aux établissements",
                    desc: "Versement direct à l'hôpital ou l'école avec reçu publié en ligne.",
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile Money & Diaspora",
                    desc: "Contribution rapide via M-Pesa, Airtel, Orange, Visa et Mastercard.",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-3.5 bg-tosunga-black/70 hover:bg-tosunga-black p-3.5 rounded-2xl border border-neutral-800/90 hover:border-tosunga-green/40 transition-colors"
                    >
                      <div className="p-2 rounded-xl bg-tosunga-green/10 text-tosunga-green shrink-0 mt-0.5">
                        <Icon size={19} />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-tosunga-white">{item.title}</h3>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. BANDEAU CHIFFRES CLÉS (Crédibilité Investisseurs) */}
      <section className="bg-tosunga-greenLight border-b border-tosunga-green/20 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-extrabold text-tosunga-black">100%</p>
              <p className="text-xs font-semibold text-neutral-600 uppercase mt-1">Dossiers audités</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-tosunga-green">4 Opérateurs</p>
              <p className="text-xs font-semibold text-neutral-600 uppercase mt-1">Mobile Money + Visa</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-tosunga-black">26 Provinces</p>
              <p className="text-xs font-semibold text-neutral-600 uppercase mt-1">Couverture nationale RDC</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-tosunga-green">24h</p>
              <p className="text-xs font-semibold text-neutral-600 uppercase mt-1">Délai moyen de validation</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GRILLE DES CAUSES URGENTES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
              Urgences en cours
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-tosunga-black mt-1">
              Ils ont besoin de votre solidarité
            </h2>
          </div>
          <Link
            to="/cagnottes"
            className="text-sm font-bold text-tosunga-black hover:text-tosunga-green flex items-center gap-1 underline"
          >
            Voir toutes les cagnottes <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_CAMPAIGNS.map((item) => {
            const progress = Math.min(Math.round((item.currentAmount / item.targetAmount) * 100), 100);
            return (
              <div
                key={item.id}
                className="bg-tosunga-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-tosunga-black text-tosunga-white text-xs font-bold px-3 py-1 rounded-full">
                      {item.category} • {item.city}
                    </span>
                    {item.isVerified && (
                      <span className="absolute top-3 right-3 bg-tosunga-green text-tosunga-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                        <ShieldCheck size={14} /> Vérifié
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-lg text-tosunga-black line-clamp-2 mb-4">
                      {item.title}
                    </h3>

                                        <div className="flex justify-between text-sm">
                      <span className="font-extrabold text-tosunga-black">
                        {item.currentAmount} {item.currency}
                      </span>
                      <span className="text-neutral-500">
                        {progress}% sur {item.targetAmount} {item.currency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/cagnottes/${item.id}`}
                    className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <Heart size={18} /> Soutenir cette cause
                  </Link>
                </div>
              </div>
            );
          })}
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

