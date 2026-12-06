import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  Lock,
  FileText,
  ArrowUpRight,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { PrivacyModal, SecurityModal } from "./LegalModals";

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [alertContact, setAlertContact] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!alertContact.trim()) return;
    setSubscribed(true);
    setAlertContact("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <>
      <footer className="bg-tosunga-black text-tosunga-white border-t border-neutral-800 pb-20 lg:pb-0">
        {/* VERSION MOBILE COMPACTE (Collée bord à bord au-dessus de MobileBottomNav) */}
        <div className="lg:hidden divide-y divide-neutral-800">
          <div className="px-4 py-5 space-y-3">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-tosunga-green text-tosunga-white p-1.5 rounded-lg">
                  <HeartHandshake size={18} />
                </div>
                <span className="text-lg font-extrabold tracking-tight text-tosunga-white">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </span>
              </Link>
              <span className="inline-flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-full text-[10px] text-tosunga-green font-bold">
                <ShieldCheck size={12} /> RDC Vérifié
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Plateforme congolaise de solidarité vérifiée. Dons instantanés via Mobile Money & Carte bancaire.
            </p>
          </div>

          {/* Liens rapides & Modales Légal/Sécurité sur mobile */}
          <div className="grid grid-cols-2 divide-x divide-neutral-800 text-xs">
            <button
              type="button"
              onClick={() => setIsPrivacyOpen(true)}
              className="px-4 py-3.5 text-left font-bold text-neutral-300 hover:text-tosunga-green flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                <FileText size={14} className="text-tosunga-green" /> Confidentialité
              </span>
              <ArrowUpRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => setIsSecurityOpen(true)}
              className="px-4 py-3.5 text-left font-bold text-neutral-300 hover:text-tosunga-green flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                <Lock size={14} className="text-tosunga-green" /> Sécurité
              </span>
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="px-4 py-3.5 flex items-center justify-between text-[11px] text-neutral-500">
            <span>© {new Date().getFullYear()} Tosunga Ye RDC</span>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tosunga-green font-bold inline-flex items-center gap-1"
            >
              <MessageCircle size={13} /> Support Kinshasa
            </a>
          </div>
        </div>

        {/* VERSION DESKTOP COMPLÈTE & ENRICHIE */}
        <div className="hidden lg:block max-w-7xl mx-auto px-8 py-14">
          {/* Barre supérieure : Newsletter Alertes Urgences RDC */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 mb-12 flex items-center justify-between gap-6">
            <div className="max-w-lg">
              <span className="text-tosunga-green text-xs font-extrabold uppercase tracking-wider">
                Alertes Solidarité en temps réel
              </span>
              <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                Recevez les urgences vérifiées et les preuves d'impact
              </h3>
            </div>

            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-bold text-tosunga-green bg-tosunga-green/10 border border-tosunga-green/30 px-4 py-3 rounded-xl">
                <CheckCircle2 size={18} /> Inscription confirmée ! Merci pour votre solidarité.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2.5 w-full max-w-md">
                <input
                  type="text"
                  required
                  placeholder="Votre e-mail ou numéro WhatsApp (+243...)"
                  value={alertContact}
                  onChange={(e) => setAlertContact(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-tosunga-black border border-neutral-700 text-sm text-white placeholder-neutral-500 focus:border-tosunga-green outline-none"
                />
                <button
                  type="submit"
                  className="bg-tosunga-green hover:bg-tosunga-greenDark text-white font-bold text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <Send size={15} /> Rejoindre
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-4 gap-10">
            {/* Colonne 1 : Identité */}
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="bg-tosunga-green text-tosunga-white p-2 rounded-xl">
                  <HeartHandshake size={24} />
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-tosunga-white">
                  Tosunga<span className="text-tosunga-green">Ye</span>
                </span>
              </Link>
              <p className="text-sm text-neutral-400 leading-relaxed">
                La première plateforme congolaise de financement participatif solidaire. Réponse rapide, vérifiée et transparente aux urgences en RDC.
              </p>
              <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs text-tosunga-green font-semibold">
                <ShieldCheck size={16} /> Structure enregistrée en RDC
              </div>
            </div>

            {/* Colonne 2 : Plateforme */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tosunga-white mb-4">
                Plateforme
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-400">
                <li>
                  <Link to="/cagnottes" className="hover:text-tosunga-green transition-colors">
                    Toutes les causes urgentes
                  </Link>
                </li>
                <li>
                  <Link to="/demander-aide" className="hover:text-tosunga-green transition-colors">
                    Lancer un appel à l'aide
                  </Link>
                </li>
                <li>
                  <Link to="/comment-ca-marche" className="hover:text-tosunga-green transition-colors">
                    Comment ça marche
                  </Link>
                </li>
                <li>
                  <Link to="/transparence" className="hover:text-tosunga-green transition-colors">
                    Traçabilité & Paiements directs
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-tosunga-green transition-colors">
                    Blog & Journal d'impact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Colonne 3 : Confiance, Sécurité & Légal */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tosunga-white mb-4">
                Confiance & Sécurité
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setIsPrivacyOpen(true)}
                    className="hover:text-tosunga-green transition-colors inline-flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <FileText size={14} className="text-tosunga-green" />
                    <span>Politique de confidentialité</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsSecurityOpen(true)}
                    className="hover:text-tosunga-green transition-colors inline-flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <Lock size={14} className="text-tosunga-green" />
                    <span>Sécurité financière & Anti-fraude</span>
                  </button>
                </li>
                <li>
                  <Link to="/a-propos" className="hover:text-tosunga-green transition-colors">
                    Notre mission & Gouvernance
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-tosunga-green transition-colors">
                    Espace Partenaires & ONG
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-tosunga-green transition-colors">
                    Connexion Administration
                  </Link>
                </li>
              </ul>
            </div>

            {/* Colonne 4 : Contact RDC */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-tosunga-white mb-4">
                Contact RDC
              </h3>
              <ul className="space-y-3 text-sm text-neutral-400">
                <li className="flex items-start gap-2.5">
                  <MapPin size={18} className="text-tosunga-green shrink-0 mt-0.5" />
                  <span>Kinshasa, République Démocratique du Congo</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={18} className="text-tosunga-green shrink-0" />
                  <span>+243 81 000 0000</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={18} className="text-tosunga-green shrink-0" />
                  <span>contact@tosungaye.cd</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <p>© {new Date().getFullYear()} Tosunga Ye RDC. Tous droits réservés.</p>
            <p>Paiements sécurisés : M-Pesa • Airtel Money • Orange Money • Afrimoney • Visa / Mastercard</p>
          </div>
        </div>
      </footer>

      {/* MODALES PLEIN ÉCRAN (Masquent MobileBottomNav et Navbar) */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <SecurityModal isOpen={isSecurityOpen} onClose={() => setIsSecurityOpen(false)} />
    </>
  );
}
