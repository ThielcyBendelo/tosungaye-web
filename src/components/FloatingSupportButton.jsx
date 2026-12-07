import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, GripVertical } from "lucide-react";
import PaymentModal from "./PaymentModal";

export default function FloatingSupportButton() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [loading, setLoading] = useState(false);

  // États requis par votre PaymentModal existante
  const [currency, setCurrency] = useState("USD");
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  // Permet de distinguer un glisser-déposer (drag) d'un vrai clic
  const isDraggingRef = useRef(false);
  const lastScrollY = useRef(0);

  // Détecte le sens du scroll pour compacter le bouton automatiquement
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current + 12) {
        setIsScrollingDown(true);
      } else if (currentY < lastScrollY.current - 12) {
        setIsScrollingDown(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Campagne institutionnelle de soutien à la plateforme Tosunga Ye
  const supportCampaign = {
    id: "tosungaye-platform-support",
    title: "Soutenir l'infrastructure solidaire Tosunga Ye RDC",
    category: "Soutien Plateforme",
    city: "Kinshasa",
    location: "RDC • National",
    isVerified: true,
  };

  // Calcul transparent pour un don de soutien (10 USD ou 28 000 CDF par défaut)
  const netDonation = currency === "USD" ? 10 : 28000;
  const platformFee = 0; // 0% de commission sur le soutien direct à la plateforme
  const operatorFee = Number((netDonation * 0.035).toFixed(2));
  const breakdown = {
    netDonation,
    platformFee,
    operatorFee,
    totalToPay: Number((netDonation + operatorFee).toFixed(2)),
  };

  const handleConfirmPayment = async (paymentDetails) => {
    setLoading(true);
    try {
      // Simulation / appel API de paiement Mobile Money ou Carte
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setLoading(false);
      setIsPaymentModalOpen(false);
      alert(
        `Merci ${donorName || "cher soutien"} ! Votre contribution de ${
          breakdown.totalToPay
        } ${currency} pour Tosunga Ye RDC a bien été initiée.`
      );
    } catch {
      setLoading(false);
    }
  };

  const handleOpenClick = () => {
    if (isDraggingRef.current) return;
    setIsPaymentModalOpen(true);
  };

  return (
    <>
      {/* Bouton flottant rond & déplaçable (au-dessus de MobileBottomNav) */}
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.1}
        onDragStart={() => {
          isDraggingRef.current = true;
        }}
        onDragEnd={() => {
          setTimeout(() => {
            isDraggingRef.current = false;
          }, 120);
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-20 right-3.5 lg:bottom-6 lg:right-6 z-50 touch-none select-none"
      >
        <button
          type="button"
          onClick={handleOpenClick}
          title="Déplacer ou cliquer pour soutenir Tosunga Ye"
          aria-label="Soutenir Tosunga Ye"
          className={`group flex items-center bg-tosunga-black hover:bg-neutral-900 text-white border-2 border-tosunga-green shadow-[0_8px_25px_rgba(5,150,105,0.35)] transition-all duration-300 cursor-grab active:cursor-grabbing ${
            isScrollingDown
              ? "w-12 h-12 rounded-full justify-center opacity-85 hover:opacity-100"
              : "h-12 pl-2.5 pr-4 rounded-full gap-2"
          }`}
        >
          {/* Indicateur discret de déplacement */}
          {!isScrollingDown && (
            <GripVertical
              size={13}
              className="text-neutral-500 group-hover:text-tosunga-green transition-colors shrink-0"
            />
          )}

          {/* Pastille ronde verte */}
          <span className="w-8 h-8 rounded-full bg-tosunga-green text-white flex items-center justify-center shrink-0 shadow-xs">
            <HeartHandshake size={17} />
          </span>

          {/* Texte masqué automatiquement lors du scroll vers le bas */}
          {!isScrollingDown && (
            <span className="text-xs font-extrabold whitespace-nowrap tracking-tight">
              Soutenir <span className="text-tosunga-green">Tosunga Ye</span>
            </span>
          )}
        </button>
      </motion.div>

      {/* Modale de paiement plein écran */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        campaign={supportCampaign}
        breakdown={breakdown}
        currency={currency}
        donorName={donorName}
        setDonorName={setDonorName}
        donorPhone={donorPhone}
        setDonorPhone={setDonorPhone}
        onConfirmPayment={handleConfirmPayment}
        loading={loading}
      />
    </>
  );
}
