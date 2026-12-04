import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PageTransition = ({ children }) => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 1. Remonte tout en haut de la page immédiatement au changement d'URL
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // "instant" évite l'effet de défilement lent sur mobile
    });

    // 2. Déclenche l'animation d'apparition fluide
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50); // Léger délai pour laisser le navigateur réinitialiser le rendu

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className={`transition-all duration-300 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      {children}
    </div>
  );
};

export default PageTransition;
