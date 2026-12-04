// B:\tosungaye\frontend\src\components\PartnerModal.jsx
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ShieldCheck,
  Building2,
  FileText,
  MapPin,
  Phone,
  Mail,
  UserCheck,
  Send,
  CheckCircle2,
  Scale,
} from "lucide-react";

const PARTNER_TYPES = [
  { id: "ONG / ASBL", label: "ONG / ASBL", desc: "Organisation humanitaire ou associative" },
  { id: "Hôpital / Centre Médical", label: "Établissement de Santé", desc: "Hôpital, clinique ou centre médical agréé" },
  { id: "École / Université", label: "Institution Éducative", desc: "École, institut technique ou université" },
  { id: "Entreprise / Sponsor RSE", label: "Entreprise / Sponsor", desc: "Partenaire financier, opérateur ou mécène" },
];

const PROVINCES_RDC = [
  "Kinshasa",
  "Nord-Kivu (Goma)",
  "Sud-Kivu (Bukavu)",
  "Haut-Katanga (Lubumbashi)",
  "Lualaba (Kolwezi)",
  "Kongo-Central (Matadi)",
  "Kasaï-Oriental (Mbuji-Mayi)",
  "Kasaï-Central (Kananga)",
  "Tshopo (Kisangani)",
  "Ituri (Bunia)",
  "Autre province RDC",
];

// Numéro WhatsApp officiel de l'équipe Partenariats Tosunga Ye (format international sans +)
const TOSUNGAYE_WHATSAPP_NUMBER = "243810000000";

export default function PartnerModal({ isOpen, onClose }) {
  const [partnerType, setPartnerType] = useState("ONG / ASBL");
  const [orgName, setOrgName] = useState("");
  const [legalStatus, setLegalStatus] = useState("ASBL / Personnalité Juridique (F92)");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [province, setProvince] = useState("Kinshasa");
  const [address, setAddress] = useState("");
  const [representativeName, setRepresentativeName] = useState("");
  const [representativeRole, setRepresentativeRole] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [collaborationGoal, setCollaborationGoal] = useState("");
  const [certifiedLegal, setCertifiedLegal] = useState(false);

  // Bloque le scroll arrière-plan à l'ouverture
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

  if (!isOpen) return null;

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!certifiedLegal) return;

    const dossierRef = `PART-RDC-${Date.now().toString().slice(-5)}`;
    const dateStr = new Date().toLocaleDateString("fr-CD", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // Fiche officielle structurée pour l'équipe d'audit Tosunga Ye
    const message = [
      `*DEMANDE OFFICIELLE DE PARTENARIAT - TOSUNGA YE*`,
      `Réf. Dossier : *${dossierRef}* | Date : ${dateStr}`,
      `----------------------------------------`,
      `*1. IDENTIFICATION DE L'ORGANISATION*`,
      `• Dénomination : *${orgName.trim()}*`,
      `• Catégorie : ${partnerType}`,
      `• Province / Ville : ${province}`,
      `• Adresse du siège : ${address.trim()}`,
      ``,
      `*2. LÉGALISATION & CONFORMITÉ RDC*`,
      `• Statut juridique : ${legalStatus}`,
      `• N° Enregistrement (RCCM / ID.NAT / F92) : *${registrationNumber.trim().toUpperCase()}*`,
      ``,
      `*3. REPRÉSENTANT LÉGAL / POINT FOCAL*`,
      `• Nom complet : ${representativeName.trim()}`,
      `• Fonction : ${representativeRole.trim()}`,
      `• Téléphone / WhatsApp : ${phone.trim()}`,
      `• Email officiel : ${email.trim() || "Non renseigné"}`,
      ``,
      `*4. OBJET DU PARTENARIAT*`,
      `${collaborationGoal.trim()}`,
      `----------------------------------------`,
      `_Dossier certifié conforme aux lois en vigueur en RDC et soumis pour audit d'entrée._`,
    ].join("\n");

    const whatsappUrl = `https://wa.me{TOSUNGAYE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return createPortal(
    <div
      style={{ backgroundColor: "rgba(15, 23, 42, 0.9)" }}
      className="fixed inset-0 z-[99999] flex items-center justify-center sm:p-4"
    >
      {/* Conteneur 100% BLANC OPAQUE, plein écran sur mobile (masque la barre de navigation) */}
      <div
        style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
        className="w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] sm:max-w-2xl sm:rounded-3xl flex flex-col justify-between overflow-hidden shadow-2xl border border-slate-200"
      >
        {/* EN-TÊTE INSTITUTIONNEL NOIR & BLEU */}
        <div
          style={{ backgroundColor: "#0F172A", color: "#FFFFFF" }}
          className="px-5 py-4 flex items-center justify-between shrink-0 border-b-4 border-sky-600"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400">
              <Building2 size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-sm sm:text-base text-white">
                  Devenir Partenaire Officiel
                </h2>
                <span className="hidden sm:inline-block bg-sky-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  RDC
                </span>
              </div>
              <p className="text-[11px] text-sky-300">
                Accréditation & Convention de partenariat Tosunga Ye
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* FORMULAIRE DÉFILANT */}
        <form
          onSubmit={handleSendWhatsApp}
          style={{ backgroundColor: "#FFFFFF" }}
          className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6"
        >
          {/* Bandeau d'information conformité */}
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex items-start gap-3">
            <Scale size={20} className="text-sky-700 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <p className="font-extrabold text-slate-900">
                Procédure d'agrément institutionnel
              </p>
              <p className="mt-0.5">
                Pour garantir la transparence envers les donateurs, chaque structure partenaire fait l'objet d'une vérification légale avant l'ouverture de son espace dédié.
              </p>
            </div>
          </div>

          {/* 1. TYPE DE PARTENAIRE */}
          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2.5">
              1. Catégorie de votre structure *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PARTNER_TYPES.map((type) => {
                const isSelected = partnerType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setPartnerType(type.id)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-50/70 shadow-sm"
                        : "border-slate-200 hover:border-sky-400 bg-white"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {type.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {type.desc}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. LÉGALISATION & ENREGISTREMENT EN RDC */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-slate-900">
              <FileText size={16} className="text-sky-600" />
              <span>2. Informations légales & juridiques (RDC)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Dénomination officielle de l'organisation *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Fondation Espoir Congo / Hôpital Saint-Luc"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Statut juridique *
                </label>
                <select
                  value={legalStatus}
                  onChange={(e) => setLegalStatus(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold focus:outline-none focus:border-sky-600"
                >
                  <option value="ASBL / Personnalité Juridique (F92)">
                    ASBL / Personnalité Juridique (F92)
                  </option>
                  <option value="Société Commerciale (SARL / SA)">
                    Société Commerciale (SARL / SA)
                  </option>
                  <option value="Établissement Public / Agréé par l'État">
                    Établissement Public / Agréé par l'État
                  </option>
                  <option value="ONG Internationale enregistrée">
                    ONG Internationale enregistrée
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  N° RCCM / ID.NAT / Arrêté F92 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: CD/KIN/RCCM/24-B-00123"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm font-mono font-bold uppercase focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <MapPin size={13} className="text-emerald-600" /> Province *
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold focus:outline-none focus:border-sky-600"
                >
                  {PROVINCES_RDC.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Adresse physique du siège *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Commune, Avenue, N°"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                />
              </div>
            </div>
          </div>

          {/* 3. REPRÉSENTANT LÉGAL & CONTACT */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-slate-700">
              <UserCheck size={16} className="text-emerald-600" />
              <span>3. Responsable / Représentant légal</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Nom & Post-nom du responsable *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dr. Jean-Baptiste Ilunga"
                  value={representativeName}
                  onChange={(e) => setRepresentativeName(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Fonction / Titre officiel *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Directeur Général / Coordinateur"
                  value={representativeRole}
                  onChange={(e) => setRepresentativeRole(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <Phone size={13} className="text-emerald-600" /> Téléphone WhatsApp (+243) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ex: +243 81 234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <Mail size={13} className="text-sky-600" /> Email institutionnel
                </label>
                <input
                  type="email"
                  placeholder="direction@organisation.cd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                />
              </div>
            </div>
          </div>

          {/* 4. OBJET DU PARTENARIAT */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              4. Domaines d'intervention & attentes du partenariat *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Décrivez brièvement vos activités en RDC et la nature de la collaboration souhaitée avec Tosunga Ye..."
              value={collaborationGoal}
              onChange={(e) => setCollaborationGoal(e.target.value)}
              style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
            />
          </div>

          {/* CERTIFICATION LÉGALE */}
          <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={certifiedLegal}
              onChange={(e) => setCertifiedLegal(e.target.checked)}
              className="mt-1 w-4 h-4 accent-emerald-600 rounded cursor-pointer"
            />
            <span className="text-xs text-slate-700 leading-relaxed">
              Je certifie sur l'honneur l'exactitude des informations légales fournies et accepte que l'équipe d'audit <strong>Tosunga Ye</strong> vérifie nos documents officiels (F92, RCCM, agrément) avant validation du partenariat.
            </span>
          </label>

          {/* BOUTON D'ENVOI DIRECT VERS WHATSAPP */}
          <div className="pt-2 pb-4 sm:pb-0">
            <button
              type="submit"
              disabled={!certifiedLegal}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2.5 transition-colors text-sm sm:text-base shadow-lg cursor-pointer"
            >
              <Send size={18} />
              <span>Transmettre le dossier officiel sur WhatsApp</span>
            </button>
            <p className="text-center text-[11px] text-slate-500 mt-2.5 flex items-center justify-center gap-1">
              <ShieldCheck size={13} className="text-sky-600" />
              Traitement sous 24h à 48h par la Cellule Partenariats Tosunga Ye
            </p>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
