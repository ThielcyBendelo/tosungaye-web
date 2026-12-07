import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
  TrendingUp,
  HeartHandshake,
  MessageCircle,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from "lucide-react";

const PARTNER_TYPES = [
  {
    id: "investor",
    label: "Investisseur / Fonds",
    subject: "Investissement / Levée de fonds",
    icon: TrendingUp,
  },
  {
    id: "institution",
    label: "Hôpital / École / ONG",
    subject: "Partenariat Hôpital / ONG",
    icon: Building2,
  },
  {
    id: "donor",
    label: "Donateur / Bénéficiaire",
    subject: "Assistance Donateur / Bénéficiaire",
    icon: HeartHandshake,
  },
];

export default function ContactPage() {
  const [selectedProfile, setSelectedProfile] = useState("investor");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sent, setSent] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Investissement / Levée de fonds",
    message: "",
  });

  const handleSelectProfile = (profile) => {
    setSelectedProfile(profile.id);
    setFormData((prev) => ({ ...prev, subject: profile.subject }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("investisseurs@tosungaye.cd");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-neutral-100 sm:bg-neutral-50 py-0 sm:py-14 pb-20 sm:pb-16 px-0 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 divide-y-4 divide-neutral-200 lg:divide-y-0">
        {/* COLONNE GAUCHE : INFOS & CANAUX DIRECTS RDC */}
        <div className="lg:col-span-5 bg-tosunga-white lg:bg-transparent px-3.5 py-5 sm:p-0 space-y-4 sm:space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-tosunga-greenLight text-tosunga-green text-[10px] sm:text-xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider border border-tosunga-green/20">
              <ShieldCheck size={13} /> Contact & Partenaires • RDC
            </span>
            <h1 className="font-serif text-xl sm:text-3xl font-bold text-tosunga-black mt-2 leading-tight">
              Échangeons sur l'avenir de Tosunga Ye
            </h1>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
              Vous êtes investisseur, établissement partenaire (hôpital, école, ONG) ou donateur ? Notre direction à Kinshasa vous répond sous 24h.
            </p>
          </div>

          {/* Liste des contacts collée bord à bord sur mobile */}
          <div className="-mx-3.5 sm:mx-0 bg-tosunga-white sm:rounded-2xl border-y sm:border border-neutral-200 divide-y divide-neutral-200 overflow-hidden sm:shadow-2xs">
            <div className="px-3.5 py-3 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-tosunga-greenLight text-tosunga-green shrink-0">
                <MapPin size={16} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-neutral-400 uppercase">
                  Siège Opérationnel
                </span>
                <p className="text-xs sm:text-sm font-bold text-tosunga-black">
                  Gombe, Kinshasa • RDC
                </p>
              </div>
            </div>

            <a
              href="tel:+243810000000"
              className="px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-neutral-900 text-tosunga-green shrink-0">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-neutral-400 uppercase">
                    Ligne Directe RDC
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-tosunga-black">
                    +243 81 000 0000
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-tosunga-green bg-tosunga-green/10 px-2 py-0.5 rounded">
                Appeler
              </span>
            </a>

            <div className="px-3.5 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-tosunga-greenLight text-tosunga-green shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-neutral-400 uppercase">
                    Email Direction
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-tosunga-black truncate">
                    investisseurs@tosungaye.cd
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer shrink-0"
                title="Copier l'email"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-tosunga-green" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="px-3.5 py-3 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-600 shrink-0">
                <Clock size={16} />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-neutral-400 uppercase">
                  Horaires d'assistance
                </span>
                <p className="text-xs font-semibold text-neutral-700">
                  Lun – Sam • 08h00 à 19h00 (Heure de Kinshasa)
                </p>
              </div>
            </div>
          </div>

          {/* Bouton WhatsApp Direct Kinshasa */}
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <MessageCircle size={17} />
            <span>Écrire directement sur WhatsApp</span>
          </a>
        </div>

        {/* COLONNE DROITE : FORMULAIRE INTERACTIF */}
        <div className="lg:col-span-7 bg-tosunga-white px-3.5 py-5 sm:p-7 rounded-none sm:rounded-3xl sm:border sm:border-neutral-200 sm:shadow-sm">
          {sent ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-tosunga-greenLight text-tosunga-green flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-tosunga-black">
                Message transmis avec succès !
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                Merci <strong>{formData.name}</strong>. Notre équipe à Kinshasa analysera votre demande ({formData.subject}) et vous répondra sous 24 heures ouvrées.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setFormData((prev) => ({ ...prev, message: "" }));
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-tosunga-black transition-colors cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              {/* Sélecteur rapide de profil */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-neutral-500 mb-1.5">
                  Votre profil
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {PARTNER_TYPES.map((profile) => {
                    const Icon = profile.icon;
                    const active = selectedProfile === profile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => handleSelectProfile(profile)}
                        className={`p-2 sm:p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                          active
                            ? "bg-tosunga-greenLight border-tosunga-green text-tosunga-black"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300"
                        }`}
                      >
                        <Icon
                          size={15}
                          className={active ? "text-tosunga-green" : "text-neutral-400"}
                        />
                        <span className="text-[10px] sm:text-xs font-bold leading-tight">
                          {profile.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                    Nom complet / Organisation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Clinique Ngaliema / Jean K."
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                    Téléphone / WhatsApp (Optionnel)
                  </label>
                  <input
                    type="tel"
                    placeholder="+243 81 000 0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                    Email professionnel *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="nom@organisation.cd"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                    Objet de la demande
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-tosunga-green"
                  >
                    <option value="Investissement / Levée de fonds">
                      Investissement / Levée de fonds
                    </option>
                    <option value="Partenariat Hôpital / ONG">
                      Partenariat Hôpital / ONG
                    </option>
                    <option value="Assistance Donateur / Bénéficiaire">
                      Assistance Donateur / Bénéficiaire
                    </option>
                    <option value="Presse & Médias RDC">
                      Presse & Médias RDC
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                  Votre message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Précisez votre projet, votre établissement ou votre besoin d'accompagnement..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-bold py-3 sm:py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-xs sm:text-sm shadow-sm cursor-pointer"
              >
                <Send size={15} />
                <span>Envoyer le message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
