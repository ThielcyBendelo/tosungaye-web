// B:\tosungaye\frontend\src\components\CampaignCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ShieldCheck, Heart } from "lucide-react";

const CampaignCard = ({ item }) => {
  const progress = Math.min(
    Math.round((item.currentAmount / item.targetAmount) * 100),
    100
  );

  return (
    <div className="bg-tosunga-white rounded-none sm:rounded-3xl border-y sm:border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        {/* Image cliquable */}
        <Link
          to={`/cagnottes/${item.id}`}
          state={{ campaign: item }}
          className="block relative w-full h-64 sm:h-56 bg-neutral-200 overflow-hidden"
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover object-center brightness-105 group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 bg-tosunga-black/90 backdrop-blur-sm text-tosunga-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <span>{item.category}</span>
            <span>•</span>
            <MapPin size={12} className="text-tosunga-green" />
            <span>{item.city}</span>
          </span>
          {item.isVerified && (
            <span className="absolute top-3 right-3 bg-tosunga-green text-tosunga-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
              <ShieldCheck size={14} /> Vérifié
            </span>
          )}
        </Link>

        {/* Contenu texte et barre de progression */}
        <div className="p-4 sm:p-6">
          <Link to={`/cagnottes/${item.id}`} state={{ campaign: item }}>
            <h3 className="font-bold text-base sm:text-lg text-tosunga-black group-hover:text-tosunga-green transition-colors line-clamp-2 mb-3 sm:mb-4">
              {item.title}
            </h3>
          </Link>

          <div className="w-full bg-neutral-200 rounded-full h-2.5 mb-2 overflow-hidden">
            <div
              style={{ width: `${progress}%` }}
              className="bg-tosunga-green h-2.5 rounded-full transition-all duration-500"
            />
          </div>

          <div className="flex justify-between items-center text-xs sm:text-sm">
            <span className="font-extrabold text-tosunga-black">
              {item.currentAmount.toLocaleString()} {item.currency}
            </span>
            <span className="text-neutral-500 font-medium">
              {progress}% sur {item.targetAmount.toLocaleString()} {item.currency}
            </span>
          </div>
        </div>
      </div>

      {/* Bouton d'action */}
      <div className="p-4 sm:p-6 pt-0">
        <Link
          to={`/cagnottes/${item.id}`}
          state={{ campaign: item }}
          className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
        >
          <Heart size={18} /> Soutenir cette cause
        </Link>
      </div>
    </div>
  );
};

export default CampaignCard;
