import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  Lock,
  EyeOff,
  Server,
  UserCheck,
  FileCheck2,
  AlertTriangle,
  Smartphone,
} from "lucide-react";

function FullScreenModalShell({ isOpen, onClose, badge, title, children }) {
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
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="fixed inset-0 z-[99999] bg-neutral-50 w-screen h-[100dvh] flex flex-col overflow-hidden"
        >
          {/* En-tête fixe */}
          <header className="bg-tosunga-black text-tosunga-white px-4 sm:px-8 py-3.5 sm:py-4 border-b border-neutral-800 shrink-0">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-tosunga-green/20 border border-tosunga-green/40 text-tosunga-green flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-tosunga-green uppercase tracking-wider">
                    {badge}
                  </span>
                  <h2 className="font-serif text-base sm:text-xl font-bold leading-tight">
                    {title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {/* Contenu défilant compact (collé sur mobile) */}
          <main className="flex-1 overflow-y-auto px-0 sm:px-8 py-0 sm:py-8">
            <div className="max-w-4xl mx-auto">{children}</div>
          </main>

          {/* Barre fixe en bas (masque MobileBottomNav) */}
          <footer className="bg-tosunga-white border-t border-neutral-200 px-4 sm:px-8 py-3 shrink-0">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
              <span className="text-[11px] text-neutral-500 hidden sm:inline">
                Conforme aux normes de protection des données numériques en RDC.
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-xl bg-tosunga-black hover:bg-tosunga-green text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                J'ai compris, fermer
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* ============================================================================
   1. MODALE POLITIQUE DE CONFIDENTIALITÉ
   ============================================================================ */
export function PrivacyModal({ isOpen, onClose }) {
  const sections = [
    {
      icon: UserCheck,
      title: "1. Données collectées strictement nécessaires",
      text: "Nous collectons uniquement les informations indispensables au traitement des dons et à la vérification des dossiers d'urgence : nom complet, numéro de téléphone Mobile Money, adresse e-mail et justificatifs médicaux ou scolaires fournis volontairement.",
    },
    {
      icon: EyeOff,
      title: "2. Protection de la dignité des bénéficiaires",
      text: "Les pièces d'identité (carte d'électeur, passeport), coordonnées bancaires et dossiers médicaux confidentiels ne sont jamais rendus publics sans masquage préalable des données sensibles.",
    },
    {
      icon: Lock,
      title: "3. Zéro revente de données personnelles",
      text: "Tosunga Ye ne vend, ne loue et ne partage jamais vos numéros de téléphone ou adresses e-mail à des régies publicitaires ou des tiers commerciaux.",
    },
    {
      icon: FileCheck2,
      title: "4. Vos droits d'accès, rectification et suppression",
      text: "Conformément au Code du Numérique en RDC, chaque utilisateur peut demander la consultation, la modification ou l'effacement définitif de ses données personnelles via contact@tosungaye.cd.",
    },
  ];

  return (
    <FullScreenModalShell
      isOpen={isOpen}
      onClose={onClose}
      badge="Protection des Données • RDC"
      title="Politique de Confidentialité"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-2 gap-0 sm:gap-5 divide-y divide-neutral-200 sm:divide-y-0 border-b sm:border-b-0 border-neutral-200 bg-tosunga-white sm:bg-transparent">
        {sections.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-tosunga-white px-4 py-3.5 sm:p-6 rounded-none sm:rounded-2xl sm:border sm:border-neutral-200 flex items-start gap-3 sm:gap-4"
            >
              <div className="p-2 sm:p-2.5 rounded-xl bg-tosunga-greenLight text-tosunga-green shrink-0 mt-0.5">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-tosunga-black leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </FullScreenModalShell>
  );
}

/* ============================================================================
   2. MODALE SÉCURITÉ & ANTI-FRAUDE
   ============================================================================ */
export function SecurityModal({ isOpen, onClose }) {
  const pillars = [
    {
      icon: Smartphone,
      title: "1. Passerelles Mobile Money & Carte certifiées",
      text: "Toutes les transactions (M-Pesa, Airtel Money, Orange Money, Afrimoney, Visa/Mastercard) passent par des agrégateurs agréés avec chiffrement SSL/TLS 256 bits. Aucun code PIN n'est jamais demandé sur notre site.",
    },
    {
      icon: ShieldCheck,
      title: "2. Audit humain KYC avant mise en ligne",
      text: "Chaque appel à l'aide est vérifié sous 24h par nos équipes terrain à Kinshasa et en province (appel de l'hôpital, vérification du devis, contrôle d'identité).",
    },
    {
      icon: Server,
      title: "3. Décaissement direct sans intermédiaire",
      text: "Les fonds récoltés sont versés directement sur les comptes officiels des hôpitaux, écoles ou fournisseurs agréés — jamais sur des numéros personnels.",
    },
    {
      icon: AlertTriangle,
      title: "4. Surveillance anti-fraude & signalement 24/7",
      text: "Un système de détection bloque toute tentative de doublon ou de falsification. Tout citoyen peut signaler une anomalie en 1 clic pour gel immédiat de la cagnotte.",
    },
  ];

  return (
    <FullScreenModalShell
      isOpen={isOpen}
      onClose={onClose}
      badge="Infrastructure & Anti-Fraude"
      title="Charte de Sécurité Financière"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-2 gap-0 sm:gap-5 divide-y divide-neutral-200 sm:divide-y-0 border-b sm:border-b-0 border-neutral-200 bg-tosunga-white sm:bg-transparent">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-tosunga-white px-4 py-3.5 sm:p-6 rounded-none sm:rounded-2xl sm:border sm:border-neutral-200 flex items-start gap-3 sm:gap-4"
            >
              <div className="p-2 sm:p-2.5 rounded-xl bg-neutral-900 text-tosunga-green shrink-0 mt-0.5">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-tosunga-black leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </FullScreenModalShell>
  );
}
