import React, { useState, useEffect, useRef  } from "react";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { Search, ShieldCheck, Heart, Filter, MapPin, X } from "lucide-react";
import { CAMPAIGNS_DATA } from "../data/campaignsData";
import CampaignCard from "../components/CampaignCard";
import { getCampaignImage } from "../utils/campaignImageLoader";
import FAQSection from "../components/FAQSection";
import santeImg from "../assets/sante.jpeg";

const ALL_CAMPAIGNS = [
  // ================= CATÉGORIE : SANTÉ (5 cagnottes) =================
  {
    id: "17",
    title: "Intervention chirurgicale urgente pour maman Béatrice à Kinshasa",
    category: "Santé",
    city: "Kinshasa",
    targetAmount: 1500,
    currentAmount: 980,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "18",
    title: "Achat d'un fauteuil roulant motorisé pour Patrick à Matadi",
    category: "Santé",
    city: "Matadi",
    targetAmount: 600,
    currentAmount: 210,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "19",
    title: "Traitement pédiatrique et soins intensifs pour le petit Samuel à Goma",
    category: "Santé",
    city: "Goma",
    targetAmount: 950,
    currentAmount: 720,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "20",
    title: "Campagne de dépistage et médicaments gratuits pour les aînés à Bukavu",
    category: "Santé",
    city: "Bukavu",
    targetAmount: 2000,
    currentAmount: 1150,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "21",
    title: "Financement d'une dialyse d'urgence pour papa Jean-Claude à Lubumbashi",
    category: "Santé",
    city: "Lubumbashi",
    targetAmount: 1800,
    currentAmount: 1340,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },

  // ================= CATÉGORIE : ÉDUCATION (5 cagnottes) =================
  {
    id: "22",
    title: "Frais académiques et fournitures pour 15 orphelins à Lubumbashi",
    category: "Éducation",
    city: "Lubumbashi",
    targetAmount: 800,
    currentAmount: 640,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "23",
    title: "Équipement en bancs et tableaux pour l'école primaire de Masina",
    category: "Éducation",
    city: "Kinshasa",
    targetAmount: 1400,
    currentAmount: 890,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "24",
    title: "Bourse d'études en informatique pour 5 jeunes filles à Kisangani",
    category: "Éducation",
    city: "Kisangani",
    targetAmount: 1200,
    currentAmount: 500,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "25",
    title: "Distribution de 200 kits scolaires complets aux enfants déplacés à Beni",
    category: "Éducation",
    city: "Beni",
    targetAmount: 1000,
    currentAmount: 810,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "26",
    title: "Réhabilitation de la bibliothèque communautaire de Mbuji-Mayi",
    category: "Éducation",
    city: "Mbuji-Mayi",
    targetAmount: 1600,
    currentAmount: 430,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },

  // ================= CATÉGORIE : URGENCE (5 cagnottes) =================
  {
    id: "27",
    title: "Reconstruction du toit d'une famille sinistrée après les pluies à Goma",
    category: "Urgence",
    city: "Goma",
    targetAmount: 1200,
    currentAmount: 450,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "12",
    title: "Aide alimentaire d'urgence pour 40 familles victimes d'inondations à Kinshasa",
    category: "Urgence",
    city: "Kinshasa",
    targetAmount: 2500,
    currentAmount: 1920,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "13",
    title: "Forage d'un puits d'eau potable d'urgence pour un quartier de Kananga",
    category: "Urgence",
    city: "Kananga",
    targetAmount: 3000,
    currentAmount: 2100,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "14",
    title: "Relogement d'urgence après l'incendie d'une habitation à Bukavu",
    category: "Urgence",
    city: "Bukavu",
    targetAmount: 1100,
    currentAmount: 670,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "15",
    title: "Approvisionnement en kits d'hygiène et couvertures à Rutshuru",
    category: "Urgence",
    city: "Rutshuru",
    targetAmount: 1500,
    currentAmount: 980,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },

  // ================= CATÉGORIE : ENTREPRENEURIAT (5 cagnottes) =================
  {
    id: "16",
    title: "Achat d'un moulin à manioc pour une coopérative de femmes à Kikwit",
    category: "Entrepreneuriat",
    city: "Kikwit",
    targetAmount: 1300,
    currentAmount: 910,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "17",
    title: "Lancement d'un atelier de couture moderne pour jeunes diplômés à Kinshasa",
    category: "Entrepreneuriat",
    city: "Kinshasa",
    targetAmount: 1700,
    currentAmount: 1120,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "18",
    title: "Financement d'une ferme avicole communautaire à Kolwezi",
    category: "Entrepreneuriat",
    city: "Kolwezi",
    targetAmount: 2200,
    currentAmount: 1450,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "19",
    title: "Acquisition de panneaux solaires pour un cybercafé étudiant à Lubumbashi",
    category: "Entrepreneuriat",
    city: "Lubumbashi",
    targetAmount: 1900,
    currentAmount: 760,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
  {
    id: "20",
    title: "Micro-crédit solidaire pour 10 maraîchères du marché de Matadi",
    category: "Entrepreneuriat",
    city: "Matadi",
    targetAmount: 1000,
    currentAmount: 850,
    currency: "USD",
    imageUrl: santeImg,
    isVerified: true,
  },
];

const CATEGORIES = ["Toutes", "Santé", "Éducation", "Urgence", "Entrepreneuriat"];

export default function CampaignsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [searchQuery, setSearchQuery] = useState("");
  const filterInputRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const urlQuery = searchParams.get("search") || searchParams.get("q");
    if (urlQuery) {
      setSearchQuery(urlQuery);
    }
  }, [searchParams]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    filterInputRef.current?.blur();
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery.trim() });
    } else {
      setSearchParams({});
    }
  };

  const rawList = ALL_CAMPAIGNS.length > 0 ? ALL_CAMPAIGNS : CAMPAIGNS_DATA;

// Associe automatiquement à chaque carte l'image de src/assets/campaigns/ selon son ID
const campaignsList = rawList.map((item) => ({
  ...item,
  imageUrl: getCampaignImage(item.id, item.imageUrl),
}));

const filteredCampaigns = campaignsList.filter((c) => {
  const matchesCategory = selectedCategory === "Toutes" || c.category === selectedCategory;
  const matchesSearch =
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.city.toLowerCase().includes(searchQuery.toLowerCase());
  return matchesCategory && matchesSearch;
});

const getCategoryCount = (cat) => {
  if (cat === "Toutes") return campaignsList.length;
  return campaignsList.filter((c) => c.category === cat).length;
};




  return (
    <div className="min-h-screen bg-neutral-100 py-6 sm:py-12 px-0 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête avec padding conservé sur mobile */}
        <div className="hidden sm:block mb-6 sm:mb-10 px-4 sm:px-0">
          <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
            Toutes les causes vérifiées ({filteredCampaigns.length})
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-tosunga-black mt-1">
            Soutenez une urgence en RDC
          </h1>
        </div>

        {/* Barre de recherche et filtres */}
<div className="bg-tosunga-white p-4 sm:rounded-2xl border-y sm:border border-neutral-200 shadow-sm mb-4 sm:mb-8 flex flex-col md:flex-row gap-3 sm:gap-4 justify-between items-center">
  <form onSubmit={handleFilterSubmit} className="relative w-full md:w-96">
    <Search className="absolute left-3.5 top-3 text-neutral-400 pointer-events-none" size={18} />
    <input
      ref={filterInputRef}
      type="search"
      enterKeyHint="search"
      placeholder="Rechercher par ville (Kinshasa, Goma...) ou mot-clé"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green [&::-webkit-search-cancel-button]:hidden"
    />
    {searchQuery.length > 0 && (
      <button
        type="button"
        onClick={() => {
          setSearchQuery("");
          setSearchParams({});
          filterInputRef.current?.focus();
        }}
        className="absolute right-3 top-2.5 text-neutral-400 hover:text-tosunga-black cursor-pointer"
        aria-label="Effacer la recherche"
      >
        <X size={16} />
      </button>
    )}
  </form>

  <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
    <Filter size={16} className="text-neutral-500 shrink-0 mr-1" />
    {CATEGORIES.map((cat) => (
      <button
        key={cat}
        onClick={() => setSelectedCategory(cat)}
        className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
          selectedCategory === cat
            ? "bg-tosunga-black text-tosunga-white"
            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
        }`}
      >
        <span>{cat}</span>
        <span
          className={`px-1.5 py-0.5 rounded-full text-[10px] ${
            selectedCategory === cat
              ? "bg-tosunga-green text-white"
              : "bg-neutral-200 text-neutral-600"
          }`}
        >
          {getCategoryCount(cat)}
        </span>
      </button>
    ))}
  </div>
</div>

        {/* Grille des résultats : Collées sans espace en plein écran sur mobile */}
        {filteredCampaigns.length === 0 ? (
          <div className="text-center py-12 mx-3.5 sm:mx-0 bg-tosunga-white rounded-2xl border border-neutral-200">
            <p className="text-neutral-500 text-xs sm:text-sm font-medium">
              Aucune cagnotte ne correspond à votre recherche.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-6 divide-y-4 divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200">
            {filteredCampaigns.map((item) => {
              const progress = Math.min(
                Math.round((item.currentAmount / item.targetAmount) * 100),
                100
              );
              return (
                <div
                  key={item.id}
                  className="bg-tosunga-white rounded-none sm:rounded-2xl sm:border sm:border-neutral-200 overflow-hidden sm:shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between m-0"
                >
                  <div>
                    {/* Image pleine largeur mobile, compacte et lumineuse */}
                    <div className="relative w-full h-44 sm:h-48 bg-neutral-200">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center brightness-105"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-tosunga-black/90 backdrop-blur-sm text-tosunga-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:py-1 rounded-full flex items-center gap-1">
                        <span>{item.category}</span>
                        <span>•</span>
                        <MapPin size={11} className="text-tosunga-green" />
                        <span>{item.city}</span>
                      </span>
                      {item.isVerified && (
                        <span className="absolute top-2.5 right-2.5 bg-tosunga-green text-tosunga-white text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-1 shadow">
                          <ShieldCheck size={12} /> Vérifié
                        </span>
                      )}
                    </div>

                    {/* Détails compacts */}
                    <div className="p-3.5 sm:p-5">
                      <h3 className="font-bold text-sm sm:text-base text-tosunga-black line-clamp-2 leading-snug mb-2.5 sm:mb-3">
                        {item.title}
                      </h3>

                      <div className="w-full bg-neutral-200 rounded-full h-1.5 sm:h-2 mb-2 overflow-hidden">
                        <div
                          style={{ width: `${progress}%` }}
                          className="bg-tosunga-green h-full rounded-full transition-all duration-500"
                        />
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="font-extrabold text-tosunga-black">
                          {item.currentAmount.toLocaleString()} {item.currency}
                        </span>
                        <span className="text-[11px] text-neutral-500 font-medium">
                          {progress}% sur {item.targetAmount.toLocaleString()} {item.currency}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bouton d'action compact */}
                  <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-5 pt-0">
                    <Link
                      to={`/cagnottes/${item.id}`}
                      state={{ campaign: item }}
                      className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-xs sm:text-sm"
                    >
                      <Heart size={15} /> Soutenir cette cause
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <FAQSection />
    </div>
  );
}
