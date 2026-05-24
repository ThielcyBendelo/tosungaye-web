import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaUserShield } from "react-icons/fa";

function GoogleMapsSection() {
  return (
    <section className="py-20 px-4 bg-slate-950 border-t border-slate-900/60" id="localisation">
      <div className="max-w-4xl mx-auto">
        
        {/* Header de section (Bleu Ciel & Blanc) */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-sky-500/10 rounded-full">
              <FaUserShield className="text-sky-400 text-2xl animate-pulse" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
            Siège <span className="text-sky-400">Opérationnel</span>
          </h2>
          <div className="h-0.5 w-16 bg-sky-500/50 mx-auto mt-4"></div>
        </div>

        {/* Conteneur Carte et Infos */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Carte Google Maps avec filtre de nuit technique */}
            <div className="lg:col-span-8 h-[350px] relative">
              <iframe 
                title="Google Maps localisation" 
                src="https://www.google.com/maps?q=Avenue+Kimwenza+A%2FA25,+Kinshasa,+DR+Congo&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(92%) hue-rotate(180deg) brightness(95%) contrast(90%)" }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[15px] border-slate-950/20 shadow-inner"></div>
            </div>

            {/* Infos de contact style Terminal Réseau */}
            <div className="lg:col-span-4 p-8 flex flex-col justify-center bg-slate-900/50 backdrop-blur-md">
              <div className="space-y-6">
                
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="text-sky-400 mt-1" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 font-mono">Coordonnées</h4>
                    <p className="text-slate-300 text-sm font-medium">Avenue Kimwenza A/A25,<br />Kinshasa, DR Congo</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhoneAlt className="text-sky-400 mt-1" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 font-mono">Ligne Directe</h4>
                    <p className="text-slate-300 text-sm font-medium">+243 814 176 800</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope className="text-sky-400 mt-1" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 font-mono">Canal Chiffré</h4>
                    <p className="text-slate-300 text-sm font-medium break-all">ingebair-nono@gmail.com</p>
                  </div>
                </div>

              </div>

              {/* Bouton d'action Bleu Ciel / Texte sombre */}
              <button 
                onClick={() => window.open('https://www.google.com/maps?q=Avenue+Kimwenza+A%2FA25,+Kinshasa,+DR+Congo', '_blank')} 
                className="mt-8 w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all font-mono shadow-md shadow-sky-500/10"
              >
                Lancer l'itinéraire
              </button>
            </div>

          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-8 font-mono tracking-wide">
          // ZONE SÉCURISÉE — ACCÈS SUR RENDEZ-VOUS UNIQUEMENT
        </p>
      </div>
    </section>
  );
}

export default GoogleMapsSection;
