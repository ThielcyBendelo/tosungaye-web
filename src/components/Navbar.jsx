import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import RequestHelpModal from "./RequestHelpModal";
import {
  HeartHandshake,
  Search,
  X,
  PlusCircle,
  Menu,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Heart,
  Info,
  HelpCircle,
  Home,
  ChevronDown,
} from "lucide-react";

const SEARCHABLE_CAUSES = [
  {
    id: "1",
    title: "Intervention chirurgicale urgente pour maman Béatrice à Kinshasa",
    category: "Santé",
    city: "Kinshasa",
    beneficiary: "Famille Mbala",
    currentAmount: 980,
    targetAmount: 1500,
    currency: "USD",
  },
  {
    id: "2",
    title: "Frais académiques et fournitures pour 15 orphelins à Lubumbashi",
    category: "Éducation",
    city: "Lubumbashi",
    beneficiary: "Orphelinat Espoir",
    currentAmount: 640,
    targetAmount: 800,
    currency: "USD",
  },
  {
    id: "3",
    title: "Reconstruction du toit d'une famille sinistrée après les pluies à Goma",
    category: "Urgence",
    city: "Goma",
    beneficiary: "Famille Kahindo",
    currentAmount: 450,
    targetAmount: 1200,
    currency: "USD",
  },
  {
    id: "4",
    title: "Achat d'un fauteuil roulant motorisé pour Patrick à Matadi",
    category: "Santé",
    city: "Matadi",
    beneficiary: "Patrick Nzuzi",
    currentAmount: 210,
    targetAmount: 600,
    currency: "USD",
  },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAboutDesktopOpen, setIsAboutDesktopOpen] = useState(false);
  const [isAboutMobileOpen, setIsAboutMobileOpen] = useState(false);

  const [isRequestHelpModalOpen, setIsRequestHelpModalOpen] = useState(false);

// Fonction qui ferme le menu mobile (si ouvert) puis ouvre la modale
const handleOpenRequestHelp = () => {
  // Si vous avez un état pour le menu mobile, par exemple setIsMobileMenuOpen(false) :
  // setIsMobileMenuOpen(false);
  setIsRequestHelpModalOpen(true);
};



  const searchInputRef = useRef(null);
  const aboutDropdownRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setIsAboutDesktopOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(event.target)
      ) {
        setIsAboutDesktopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCHABLE_CAUSES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.beneficiary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleNavigate = (path) => {
    setIsMobileMenuOpen(false);
    setIsAboutDesktopOpen(false);
    setIsAboutMobileOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
    navigate(path);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    searchInputRef.current?.blur();

    if (searchResults.length === 1) {
      handleNavigate(`/cagnottes/${searchResults[0].id}`);
    } else {
      handleNavigate(`/cagnottes?search=${encodeURIComponent(query)}`);
    }
  };

  const navItems = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/cagnottes", label: "Causes urgentes", icon: Heart },
    { href: "/comment-ca-marche", label: "Comment ça marche", icon: HelpCircle },
    { href: "/transparence", label: "Transparence", icon: ShieldCheck },
    { href: "/a-propos", label: "Pourquoi nous", icon: Info },
  ];

  const aboutSubItems = [
    { href: "/a-propos", label: "À propos de nous" },
    { href: "/blog", label: "Blog & Impacts" },
    { href: "/faq", label: "FAQ" },
    { href: "/clients-satisfaits", label: "Clients satisfaits" },
    { href: "/comment-ca-marche", label: "Comment ça fonctionne" },
    { href: "/notre-mission", label: "Notre mission" },
    { href: "/politique-confidentialite", label: "Politique de confidentialité" },
    { href: "/contact", label: "Nous contacter" },
  ];

  const isAboutActive = aboutSubItems.some(
    (sub) => location.pathname === sub.href
  );

  return (
    <>
      <nav className="sticky top-0 left-0 right-0 z-40 bg-tosunga-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4">
            <div
              onClick={() => handleNavigate("/")}
              className="flex items-center gap-3 cursor-pointer group shrink-0"
            >
              <div className="bg-tosunga-black text-tosunga-green p-2.5 rounded-2xl group-hover:bg-tosunga-green group-hover:text-tosunga-white transition-all duration-200 shadow-sm">
                <HeartHandshake size={26} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight text-tosunga-black leading-none">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mt-1">
                  Solidarité • RDC
                </span>
              </div>
            </div>

                                    {/* Navigation Desktop sur une seule ligne */}
            <div className="hidden lg:flex items-center gap-1 whitespace-nowrap">
              {navItems
                .filter((item) => item.href !== "/a-propos")
                .map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleNavigate(item.href)}
                      className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                        isActive
                          ? "bg-tosunga-greenLight text-tosunga-green"
                          : "text-neutral-700 hover:text-tosunga-black hover:bg-neutral-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

              {/* Catégorie déroulante : À propos */}
              <div className="relative" ref={aboutDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsAboutDesktopOpen((prev) => !prev)}
                  className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isAboutActive || isAboutDesktopOpen
                      ? "bg-tosunga-greenLight text-tosunga-green"
                      : "text-neutral-700 hover:text-tosunga-black hover:bg-neutral-100"
                  }`}
                >
                  <span>À propos</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      isAboutDesktopOpen ? "rotate-180 text-tosunga-green" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isAboutDesktopOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-neutral-200 shadow-xl py-2 z-50"
                    >
                      {aboutSubItems.map((sub) => {
                        const subActive = location.pathname === sub.href;
                        return (
                          <button
                            key={sub.href}
                            type="button"
                            onClick={() => handleAboutSubClick(sub.href)}
                            className={`w-full text-left px-4 py-2.5 text-xs xl:text-sm font-bold transition-colors cursor-pointer flex items-center justify-between ${
                              subActive
                                ? "bg-tosunga-greenLight text-tosunga-green"
                                : "text-neutral-700 hover:bg-neutral-50 hover:text-tosunga-black"
                            }`}
                          >
                            <span>{sub.label}</span>
                            {subActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-tosunga-green" />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Actions Droite : Recherche compacte + CTA */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Bouton de recherche compact */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200 text-neutral-600 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                aria-label="Rechercher une cause"
              >
                <Search size={15} className="text-tosunga-green shrink-0" />
                <span className="hidden sm:inline">Rechercher</span>
              </button>

              {/* Bouton Demander de l'aide */}
              <button
                type="button"
                onClick={() => handleNavigate("/login")}
                className="hidden sm:flex items-center gap-1.5 bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold text-xs xl:text-sm px-3.5 py-2.5 rounded-xl whitespace-nowrap transition-all shadow-sm cursor-pointer"
              >
                <PlusCircle size={16} className="text-tosunga-green shrink-0" />
                <span>Se connecter</span>
              </button>

              {/* Bouton Menu Mobile */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-neutral-100 text-tosunga-black hover:bg-tosunga-black hover:text-tosunga-white transition-colors cursor-pointer"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>


            {/* MENU MOBILE PLEIN ÉCRAN SUR FOND BLANC (Masque automatiquement la barre inférieure) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ backgroundColor: "#FFFFFF" }}
            className="fixed inset-0 z-[90] h-[100dvh] lg:hidden bg-white text-tosunga-black flex flex-col justify-between p-6 overflow-y-auto"
          >
            {/* En-tête du menu plein écran */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
              <div className="flex items-center gap-2.5">
                <div className="bg-tosunga-black text-tosunga-green p-2 rounded-xl">
                  <HeartHandshake size={24} />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-tosunga-black">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-neutral-100 text-tosunga-black hover:bg-tosunga-black hover:text-white border border-neutral-200 cursor-pointer transition-colors"
                aria-label="Fermer le menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Liens principaux + Catégorie dépliable "À propos" */}
            <div className="my-auto py-6 space-y-3">
              {navItems
                .filter((item) => item.href !== "/a-propos")
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => handleNavigate(item.href)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-base font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-tosunga-green text-white shadow-md"
                          : "bg-neutral-100 text-tosunga-black hover:bg-neutral-200/80"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <Icon
                          size={20}
                          className={isActive ? "text-white" : "text-tosunga-green"}
                        />
                        {item.label}
                      </span>
                      <ArrowRight size={18} className="opacity-60" />
                    </button>
                  );
                })}

              {/* Catégorie "À propos" avec sous-catégories dépliables */}
              <div className="rounded-2xl border border-neutral-200 bg-neutral-100 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsAboutMobileOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-base font-bold transition-all cursor-pointer ${
                    isAboutActive || isAboutMobileOpen
                      ? "bg-tosunga-greenLight text-tosunga-green"
                      : "text-tosunga-black hover:bg-neutral-200/80"
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <Info
                      size={20}
                      className={
                        isAboutActive || isAboutMobileOpen
                          ? "text-tosunga-green"
                          : "text-sky-600"
                      }
                    />
                    <span>À propos</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-200 ${
                      isAboutMobileOpen ? "rotate-180 text-tosunga-green" : "opacity-60"
                    }`}
                  />
                </button>

                {isAboutMobileOpen && (
                  <div className="bg-white border-t border-neutral-200 p-2 space-y-1">
                    {aboutSubItems.map((sub) => {
                      const subActive = location.pathname === sub.href;
                      return (
                        <button
                          key={sub.href}
                          type="button"
                          onClick={() => handleNavigate(sub.href)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                            subActive
                              ? "bg-tosunga-greenLight text-tosunga-green"
                              : "text-neutral-700 hover:bg-neutral-100 hover:text-tosunga-black"
                          }`}
                        >
                          <span>{sub.label}</span>
                          <ArrowRight size={15} className="text-neutral-400" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

           {/* Pied du menu plein écran : Bouton d'action rapide */}
<div className="pt-4 border-t border-neutral-200 space-y-3">
  
  <button
    type="button"
    onClick={handleOpenRequestHelp}
    className="w-full flex items-center justify-center gap-2 bg-tosunga-black hover:bg-tosunga-green text-white font-extrabold py-4 rounded-2xl shadow-lg transition-colors cursor-pointer group"
  >
    <PlusCircle size={20} className="text-tosunga-green group-hover:text-white transition-colors" />
    <span>Lancer un appel à l'aide</span>
  </button>
  <p className="text-center text-[11px] text-neutral-500">
    Plateforme solidaire enregistrée en RDC • Mobile Money & Visa
  </p>
</div>
          </motion.div>
        )}
      </AnimatePresence>


      <AnimatePresence>
  {isSearchOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] bg-tosunga-black/95 backdrop-blur-xl flex flex-col"
    >
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-tosunga-white">
          <HeartHandshake size={24} className="text-tosunga-green" />
          <span className="font-extrabold text-lg">
            Recherche <span className="text-tosunga-green">Tosunga Ye</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsSearchOpen(false)}
          className="flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-tosunga-white px-4 py-2 rounded-xl text-xs font-bold border border-neutral-800 transition-colors cursor-pointer"
        >
          <span>Fermer</span>
          <X size={16} />
        </button>
      </div>

      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 mt-4">
        {/* Balise <form> indispensable pour capter "Entrée" sur PC et "Rechercher" sur Smartphone */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const query = searchQuery.trim();
            if (!query) return;

            // Ferme le clavier sur smartphone pour bien voir les résultats
            searchInputRef.current?.blur();

            // Si un seul résultat correspond exactement, ouvre directement la cagnotte
            if (searchResults.length === 1) {
              handleNavigate(`/cagnottes/${searchResults[0].id}`);
            } else if (searchResults.length > 1) {
              // Redirige vers la page des cagnottes avec le filtre appliqué
              handleNavigate(`/cagnottes?q=${encodeURIComponent(query)}`);
            }
          }}
          className="relative flex items-center"
        >
          <Search
            size={24}
            className="absolute left-5 text-tosunga-green pointer-events-none"
          />
          <input
            ref={searchInputRef}
            type="search"
            enterKeyHint="search"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tapez une ville (Kinshasa, Goma...), un nom ou une urgence (Santé, École)..."
            className="w-full bg-tosunga-white text-tosunga-black placeholder-neutral-400 text-base sm:text-xl font-semibold pl-14 pr-12 py-5 rounded-2xl border-2 border-tosunga-green focus:outline-none shadow-2xl [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                searchInputRef.current?.focus();
              }}
              className="absolute right-4 p-1.5 text-neutral-400 hover:text-tosunga-black cursor-pointer"
              aria-label="Effacer"
            >
              <X size={20} />
            </button>
          )}
        </form>

        {searchQuery.trim().length === 0 && (
          <div className="mt-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Recherches fréquentes en RDC
            </p>
            <div className="flex flex-wrap gap-2">
              {["Kinshasa", "Santé", "Goma", "Éducation", "Lubumbashi", "Urgence"].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="bg-neutral-900 hover:bg-tosunga-green text-tosunga-white text-xs font-bold px-4 py-2 rounded-xl border border-neutral-800 transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 mt-6 flex-1 overflow-y-auto pb-12">
        {searchQuery.trim().length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                {searchResults.length} résultat(s) trouvé(s) pour « {searchQuery} »
              </p>
              <span className="hidden sm:inline text-[11px] text-neutral-500">
                Appuyez sur <kbd className="bg-neutral-800 text-neutral-300 px-1.5 py-0.5 rounded">Entrée</kbd> pour valider
              </span>
            </div>

            {searchResults.length === 0 ? (
              <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-8 text-center">
                <p className="text-neutral-300 font-semibold">
                  Aucune cagnotte ne correspond à « {searchQuery} ».
                </p>
                <button
                  type="button"
                  onClick={() => handleNavigate("/cagnottes")}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-tosunga-green hover:underline cursor-pointer"
                >
                  Voir toutes les causes vérifiées <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {searchResults.map((cause) => {
                  const progress = Math.min(
                    Math.round((cause.currentAmount / cause.targetAmount) * 100),
                    100
                  );
                  return (
                    <motion.div
                      key={cause.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => handleNavigate(`/cagnottes/${cause.id}`)}
                      className="bg-tosunga-white hover:bg-tosunga-greenLight p-4 sm:p-5 rounded-2xl border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-tosunga-black text-tosunga-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                            {cause.category}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-semibold text-neutral-500">
                            <MapPin size={12} className="text-tosunga-green" /> {cause.city}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-semibold text-tosunga-green">
                            <ShieldCheck size={13} /> Vérifié
                          </span>
                        </div>
                        <h3 className="font-bold text-base text-tosunga-black group-hover:text-tosunga-greenDark transition-colors">
                          {cause.title}
                        </h3>
                        <p className="text-xs text-neutral-600">
                          Collecté : <strong>{cause.currentAmount} {cause.currency}</strong> sur{" "}
                          {cause.targetAmount} {cause.currency} ({progress}%)
                        </p>
                      </div>

                      <div className="shrink-0">
                        <span className="inline-flex items-center gap-1.5 bg-tosunga-green text-tosunga-white text-xs font-bold px-4 py-2.5 rounded-xl">
                          Soutenir <ArrowRight size={14} />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
                     )}
        </div>
      )}
    </div>
  </motion.div>
)}
</AnimatePresence>

{/* Modale plein écran : Lancer un appel à l'aide */}
<AnimatePresence>
  {isRequestHelpModalOpen && (
    <RequestHelpModal
      isOpen={isRequestHelpModalOpen}
      onClose={() => setIsRequestHelpModalOpen(false)}
    />
  )}
</AnimatePresence>
</>
  );
}
