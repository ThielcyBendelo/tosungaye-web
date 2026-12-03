import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaTerminal } from 'react-icons/fa';
import useParallax from '../hooks/useParallax';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import { profileImage } from '../assets/assets.js';

export default function Hero() {
  const scrollY = useParallax();
  const [elementRef] = useIntersectionObserver();
  const navigate = useNavigate();

  const backgrounds = ['/background11.jpeg', '/background12.jpeg'];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [backgrounds.length]);

  return (
    <section ref={elementRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-slate-950">
      
      {/* Background avec Parallaxe et Filtre Cyber Sombre */}
      <div 
        className="absolute inset-0 z-0 transition-all duration-1000" 
        style={{ 
          backgroundImage: `url(${backgrounds[bgIndex]})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          filter: 'brightness(0.15) contrast(1.2)', 
          transform: `translateY(${scrollY * 0.3}px)`, 
        }} 
      />

      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center mt-12">
        
        {/* Photo de profil avec anneaux de scan Bleu Ciel */}
        <div className="relative inline-block mb-8">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }} 
            className="absolute -inset-4 border border-dashed border-sky-500/30 rounded-full" 
          />
          <motion.div 
            animate={{ rotate: -360 }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }} 
            className="absolute -inset-6 border border-dotted border-sky-400/10 rounded-full" 
          />
          <div className="relative z-10 w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-2 border-sky-400 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
            <img 
              src={profileImage} 
              alt="Nono Kimbangu" 
              className="w-full h-full object-cover" 
              style={{ objectPosition: 'center 10%' }}
            />
          </div>
        </div>

        {/* Textes de Présentation Officiels */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-3 tracking-tighter uppercase">
            Nono <span className="text-sky-400">Kimbangu</span>
          </h1>
          
          <div className="flex items-center justify-center gap-2 mb-6 text-sky-400 font-mono text-xs md:text-sm tracking-widest uppercase">
            <FaTerminal className="animate-pulse text-white" /> 
            <span>Cybersecurity Administrator // Partner</span>
          </div>
          
          <p className="max-w-2xl mx-auto text-slate-300 mb-8 text-base md:text-lg leading-relaxed">
            Associé et garant de la résilience numérique chez <span className="text-white font-bold border-b border-sky-500/40 pb-0.5">MUAMOKEL AGENCY</span>. 
            Je supervise la sécurité des architectures et j'audite vos solutions applicatives face aux cybermenaces.
          </p>
        </motion.div>

        {/* Boutons d'Action Stylisés */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button 
            onClick={() => navigate('/contact')} 
            className="px-8 py-3.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-lg shadow-lg shadow-sky-500/20 transition-all hover:scale-105 tracking-wide text-sm"
          >
            SÉCURISER MON PROJET
          </button>
          <button 
            onClick={() => navigate('/services')} 
            className="px-8 py-3.5 border border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:border-sky-500/40 text-white font-medium rounded-lg transition-all tracking-wide text-sm"
          >
            AUDITER MES EXPERTISES
          </button>
        </div>

      </div>
    </section>
  );
}
