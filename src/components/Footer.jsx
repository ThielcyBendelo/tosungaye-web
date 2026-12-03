import React from "react";
import { Link } from "react-router-dom";
import { HeartHandshake, ShieldCheck, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="hidden lg:block bg-tosunga-black text-tosunga-white border-t border-neutral-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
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
              La première plateforme congolaise de financement participatif solidaire. Ensemble, apportons une réponse rapide, vérifiée et transparente aux urgences en RDC.
            </p>
            <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs text-tosunga-green font-semibold">
              <ShieldCheck size={16} /> Structure enregistrée en RDC
            </div>
          </div>

          {/* Colonne 2 : Plateforme */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-tosunga-white mb-4">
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
            </ul>
          </div>

          {/* Colonne 3 : À propos & Investisseurs */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-tosunga-white mb-4">
              Organisation
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/a-propos" className="hover:text-tosunga-green transition-colors">
                  Notre mission & Impact
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-tosunga-green transition-colors">
                  Espace Investisseurs & Partenaires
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
            <h3 className="text-sm font-bold uppercase tracking-wider text-tosunga-white mb-4">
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
          <p>Paiements sécurisés : M-Pesa • Airtel Money • Orange Money • Visa / Mastercard</p>
        </div>
      </div>
    </footer>
  );
}
