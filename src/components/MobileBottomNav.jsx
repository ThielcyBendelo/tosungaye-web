import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Heart,
  PlusCircle,
  Search,
  Menu,
  X,
  HeartHandshake,
  ShieldCheck,
  HelpCircle,
  Info,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

export default function MobileBottomNav({ onOpenSearch }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);

  // Verrouiller le défilement de la page quand le menu plein écran est ouvert
  useEffect(() => {
    if (isFullMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isFullMenuOpen]);

  const handleNavigate = (path) => {
    setIsFullMenuOpen(false);
    navigate(path);
  };

  const fullMenuLinks = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/cagnottes", label: "Causes urgentes", icon: Heart },
    { href: "/comment-ca-marche", label: "Comment ça marche", icon: HelpCircle },
    { href: "/transparence", label: "Transparence financière", icon: ShieldCheck },
    { href: "/a-propos", label: "À propos de Tosunga Ye", icon: Info },
    { href: "/contact", label: "Contact & Investisseurs", icon: PhoneCall },
  ];

  return (
    <>
      {/* 1. BARRE DE NAVIGATION INFÉRIEURE FIXE (Masquée automatiquement si le menu plein écran est ouvert) */}
      {!isFullMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-tosunga-white/95 backdrop-blur-md border-t border-neutral-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2 py-2"
        >
          <div className="grid grid-cols-5 items-center text-center">
            {/* Accueil */}
            <button
              type="button"
              onClick={() => handleNavigate("/")}
              className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                location.pathname === "/" ? "text-tosunga-green" : "text-neutral-500"
              }`}
            >
              <Home size={20} />
              <span>Accueil</span>
            </button>

            {/* Causes */}
            <button
              type="button"
              onClick={() => handleNavigate("/cagnottes")}
              className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                location.pathname === "/cagnottes" ? "text-tosunga-green" : "text-neutral-500"
              }`}
            >
              <Heart size={20} />
              <span>Causes</span>
            </button>

            {/* Bouton central surélevé : Demander de l'aide */}
            <button
              type="button"
              onClick={() => handleNavigate("/demander-aide")}
              className="flex flex-col items-center justify-center -mt-6 cursor-pointer group"
            >
              <div className="bg-tosunga-green group-active:scale-95 transition-transform text-tosunga-white p-3.5 rounded-full shadow-lg border-4 border-tosunga-white">
                <PlusCircle size={22} />
              </div>
              <span className="text-[10px] font-extrabold text-tosunga-black mt-1">
                Publier
              </span>
            </button>

            {/* Recherche rapide */}
            <button
              type="button"
              onClick={() => {
                if (onOpenSearch) {
                  onOpenSearch();
                } else {
                  handleNavigate("/cagnottes");
                }
              }}
              className="flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold text-neutral-500 hover:text-tosunga-green transition-colors cursor-pointer"
            >
              <Search size={20} />
              <span>Recherche</span>
            </button>

            {/* Bouton d'ouverture du Menu Plein Écran */}
            <button
              type="button"
              onClick={() => setIsFullMenuOpen(true)}
              className="flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold text-neutral-500 hover:text-tosunga-black transition-colors cursor-pointer"
            >
              <Menu size={20} />
              <span>Menu</span>
            </button>
          </div>
        </nav>
      )}

      {/* 2. MENU MOBILE PLEIN ÉCRAN */}
      <AnimatePresence>
        {isFullMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 lg:hidden bg-tosunga-black text-tosunga-white flex flex-col justify-between p-6 overflow-y-auto"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-5">
              <div className="flex items-center gap-2.5">
                <div className="bg-tosunga-green text-tosunga-white p-2 rounded-xl">
                  <HeartHandshake size={24} />
                </div>
                <span className="text-xl font-extrabold tracking-tight">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsFullMenuOpen(false)}
                className="p-2.5 rounded-xl bg-neutral-900 text-neutral-300 hover:text-tosunga-white border border-neutral-800 cursor-pointer"
                aria-label="Fermer le menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Liste complète des liens */}
            <div className="my-auto py-6 space-y-2.5">
              {fullMenuLinks.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavigate(item.href)}
                    className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-tosunga-green text-tosunga-white shadow-lg"
                        : "bg-neutral-900/90 text-neutral-200 hover:bg-neutral-800"
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <Icon
                        size={19}
                        className={isActive ? "text-tosunga-white" : "text-tosunga-green"}
                      />
                      {item.label}
                    </span>
                    <ArrowRight size={17} className="opacity-60" />
                  </button>
                );
              })}
            </div>

            {/* Pied du menu plein écran */}
            <div className="pt-4 border-t border-neutral-800 space-y-3">
              <button
                onClick={() => handleNavigate("/demander-aide")}
                className="w-full flex items-center justify-center gap-2 bg-tosunga-white text-tosunga-black font-extrabold py-4 rounded-2xl shadow-lg cursor-pointer"
              >
                <PlusCircle size={20} className="text-tosunga-green" />
                Lancer un appel à l'aide
              </button>
              <p className="text-center text-[11px] text-neutral-500">
                Structure enregistrée en RDC • Paiements Mobile Money & Visa
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
