import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShieldCheck, Heart, Filter } from "lucide-react";

const ALL_CAMPAIGNS = [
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
  {
    id: "4",
    title: "Achat d'un fauteuil roulant motorisé pour Patrick à Matadi",
    category: "Santé",
    city: "Matadi",
    targetAmount: 600,
    currentAmount: 210,
    currency: "USD",
    imageUrl: "https://unsplash.com",
    isVerified: true,
  },
];

const CATEGORIES = ["Toutes", "Santé", "Éducation", "Urgence", "Entrepreneuriat"];

export default function CampaignsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCampaigns = ALL_CAMPAIGNS.filter((c) => {
    const matchesCategory = selectedCategory === "Toutes" || c.category === selectedCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-tosunga-green font-bold text-xs uppercase tracking-wider">
            Toutes les causes vérifiées
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-tosunga-black mt-1">
            Soutenez une urgence en RDC
          </h1>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="bg-tosunga-white p-4 rounded-2xl border border-neutral-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 text-neutral-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher par ville (Kinshasa, Goma...) ou mot-clé"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <Filter size={16} className="text-neutral-500 shrink-0 mr-1" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-tosunga-black text-tosunga-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grille des résultats */}
        {filteredCampaigns.length === 0 ? (
          <div className="text-center py-20 bg-tosunga-white rounded-3xl border border-neutral-200">
            <p className="text-neutral-500 font-medium">Aucune cagnotte ne correspond à votre recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredCampaigns.map((item) => {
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

                      <div className="w-full bg-neutral-200 rounded-full h-2.5 mb-2 overflow-hidden">
                        <div
                          style={{ width: `${progress}%` }}
                          className="bg-tosunga-green h-2.5 rounded-full"
                        />
                      </div>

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
        )}
      </div>
    </div>
  );
}
