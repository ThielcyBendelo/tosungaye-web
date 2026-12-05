import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  FileCheck2,
  Building2,
  MapPin,
  Calendar,
  Lock,
} from "lucide-react";

export default function ProofModal({ isOpen, onClose, campaign }) {
  // Bloque le scroll de la page en arrière-plan quand la modale est ouverte
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && campaign && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="fixed inset-0 z-[99999] bg-neutral-50 w-screen h-[100dvh] flex flex-col overflow-hidden"
        >
          {/* 1. En-tête fixe en haut (masque la Navbar) */}
          <header className="bg-tosunga-black text-tosunga-white px-4 sm:px-8 py-4 border-b border-neutral-800 shrink-0">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-tosunga-green/20 border border-tosunga-green/40 text-tosunga-green flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <span className="block text-[10px] sm:text-xs font-bold text-tosunga-green uppercase tracking-wider">
                    Audit & Transparence RDC
                  </span>
                  <h2 className="font-serif text-base sm:text-xl font-bold leading-tight">
                    Justificatif Officiel Vérifié
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le justificatif"
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          {/* 2. Zone de contenu défilante centrée */}
          <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-8">
            <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
              {/* Carte récapitulative du dossier */}
              <div className="bg-tosunga-white p-4 sm:p-6 rounded-2xl border border-neutral-200 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase px-2.5 py-1 rounded-full bg-tosunga-greenLight text-tosunga-green border border-tosunga-green/20">
                    Dossier #TY-{String(campaign.id).padStart(4, "0")}
                  </span>
                  <span className="text-xs text-neutral-500 flex items-center gap-1">
                    <Calendar size={13} /> Validé en 2026
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base sm:text-xl text-tosunga-black leading-snug">
                  {campaign.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 pt-1">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-tosunga-green" />
                    {campaign.location || campaign.city}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Building2 size={14} className="text-tosunga-green" />
                    Bénéficiaire : {campaign.institutionName || "Établissement agréé RDC"}
                  </span>
                </div>
              </div>

              {/* Aperçu du document officiel */}
              <div className="relative bg-tosunga-white rounded-2xl border-2 border-dashed border-neutral-300 p-4 sm:p-7 overflow-hidden">
                {campaign.proofUrl ? (
                  <img
                    src={campaign.proofUrl}
                    alt="Justificatif officiel"
                    className="w-full max-h-[60vh] object-contain rounded-xl mx-auto"
                  />
                ) : (
                  <div className="space-y-4 text-xs sm:text-sm text-neutral-700">
                    <div className="flex items-center justify-between border-b border-neutral-200 pb-3.5">
                      <div>
                        <p className="font-extrabold text-tosunga-black uppercase text-xs sm:text-sm">
                          Attestation de Contrôle & Devis Validé
                        </p>
                        <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
                          Cellule d'Audit Terrain • Kinshasa, RDC
                        </p>
                      </div>
                      <FileCheck2 size={32} className="text-tosunga-green shrink-0" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-neutral-50 p-3.5 sm:p-4 rounded-xl border border-neutral-200/80">
                      <div>
                        <span className="block text-[10px] sm:text-xs text-neutral-500 uppercase">
                          Catégorie
                        </span>
                        <span className="font-bold text-tosunga-black text-sm">
                          {campaign.category}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] sm:text-xs text-neutral-500 uppercase">
                          Montant Certifié
                        </span>
                        <span className="font-bold text-tosunga-green text-sm">
                          {campaign.targetAmount.toLocaleString()} {campaign.currency || "USD"}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 pt-1">
                      <li>✓ Identité du demandeur vérifiée (Carte d'électeur / Passeport).</li>
                      <li>✓ Facture proforma / devis authentifié auprès de l'établissement.</li>
                      <li>✓ Décaissement direct garanti sans intermédiaire.</li>
                    </ul>
                  </div>
                )}

                <div className="mt-5 pt-3.5 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-tosunga-green flex items-center gap-1.5">
                    <ShieldCheck size={15} /> Authentifié par Tosunga Ye
                  </span>
                  <span className="text-neutral-400 flex items-center gap-1">
                    <Lock size={12} /> Données personnelles masquées
                  </span>
                </div>
              </div>
            </div>
          </main>

          {/* 3. Barre fixe en bas (masque MobileBottomNav) */}
          <footer className="bg-tosunga-white border-t border-neutral-200 px-4 sm:px-8 py-3.5 shrink-0">
            <div className="max-w-3xl mx-auto flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-tosunga-black hover:bg-tosunga-green text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Fermer le justificatif
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
