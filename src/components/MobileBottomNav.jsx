import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import {
  Home,
  Briefcase,
  PlusCircle,
  Handshake,
  LogIn,
} from "lucide-react";
import PartnerModal from "./PartnerModal";
import RequestHelpModal from "./RequestHelpModal";

export default function MobileBottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [isRequestHelpModalOpen, setIsRequestHelpModalOpen] = useState(false);

  // Masque la barre inférieure sur les pages Login et Register
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  if (isAuthPage) {
    return null;
  }

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <>
      <nav
        aria-label="Navigation mobile"
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-tosunga-white/95 backdrop-blur-md border-t border-neutral-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2 py-2"
      >
        <div className="grid grid-cols-5 items-center text-center">
          {/* 1. Accueil */}
          <button
            type="button"
            onClick={() => handleNavigate("/")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
              location.pathname === "/"
                ? "text-tosunga-green"
                : "text-neutral-500 hover:text-tosunga-black"
            }`}
          >
            <Home size={20} />
            <span>Accueil</span>
          </button>

          {/* 2. Services */}
          <button
            type="button"
            onClick={() => handleNavigate("/services")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
              location.pathname === "/services"
                ? "text-tosunga-green"
                : "text-neutral-500 hover:text-tosunga-black"
            }`}
          >
            <Briefcase size={20} />
            <span>Services</span>
          </button>

          {/* 3. Bouton central surélevé : Ouvre la modale plein écran */}
          <button
            type="button"
            onClick={() => setIsRequestHelpModalOpen(true)}
            className="flex flex-col items-center justify-center -mt-6 cursor-pointer group"
          >
            <div className="bg-tosunga-green group-active:scale-95 transition-transform text-tosunga-white p-3.5 rounded-full shadow-lg border-4 border-tosunga-white">
              <PlusCircle size={22} />
            </div>
            <span className="text-[10px] font-extrabold text-tosunga-black mt-1">
              Publier
            </span>
          </button>

          {/* 4. Devenir Partenaire (Ouvre le modal officiel plein écran) */}
          <button
            type="button"
            onClick={() => setIsPartnerModalOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
              isPartnerModalOpen
                ? "text-tosunga-green"
                : "text-neutral-500 hover:text-tosunga-black"
            }`}
          >
            <Handshake size={20} />
            <span>Partenaire</span>
          </button>

          {/* 5. Login */}
          <button
            type="button"
            onClick={() => handleNavigate("/login")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
              location.pathname === "/login"
                ? "text-tosunga-green"
                : "text-neutral-500 hover:text-tosunga-black"
            }`}
          >
            <LogIn size={20} />
            <span>Login</span>
          </button>
        </div>
      </nav>

      {/* Modale Devenir Partenaire */}
      <PartnerModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
      />

      {/* Modale Plein Écran Demander de l'aide (avec animation de fermeture fluide) */}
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
