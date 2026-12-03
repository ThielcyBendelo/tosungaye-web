import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full uppercase">
            Contact & Investisseurs
          </span>
          <h1 className="font-serif text-3xl font-bold text-tosunga-black">
            Échangeons sur l'avenir de Tosunga Ye
          </h1>
          <p className="text-neutral-600 text-sm leading-relaxed">
            Vous êtes investisseur, partenaire institutionnel, hôpital ou donateur ? Contactez notre direction en République Démocratique du Congo.
          </p>

          <div className="space-y-4 pt-2 text-sm">
            <div className="flex items-center gap-3 text-tosunga-black font-medium">
              <MapPin className="text-tosunga-green" size={20} />
              <span>Kinshasa, République Démocratique du Congo</span>
            </div>
            <div className="flex items-center gap-3 text-tosunga-black font-medium">
              <Phone className="text-tosunga-green" size={20} />
              <span>+243 81 000 0000</span>
            </div>
            <div className="flex items-center gap-3 text-tosunga-black font-medium">
              <Mail className="text-tosunga-green" size={20} />
              <span>investisseurs@tosungaye.cd</span>
            </div>
          </div>
        </div>

        <div className="bg-tosunga-white p-8 rounded-3xl border border-neutral-200 shadow-sm">
          {sent ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="mx-auto text-tosunga-green" size={40} />
              <h3 className="font-bold text-lg text-tosunga-black">Message envoyé !</h3>
              <p className="text-xs text-neutral-600">Notre équipe vous répondra sous 24 heures ouvrées.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Nom / Organisation *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Email professionnel *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Objet</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white">
                  <option>Investissement / Levée de fonds</option>
                  <option>Partenariat Hôpital / ONG</option>
                  <option>Assistance Donateur / Bénéficiaire</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send size={16} className="text-tosunga-green" /> Envoyer le message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
