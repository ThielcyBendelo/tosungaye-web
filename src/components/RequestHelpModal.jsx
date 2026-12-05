import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileCheck,
  Trash2,
  MapPin,
  Heart,
  HelpCircle,
  Lock,
  Sparkles,
  Building2,
  X,
  Phone,
  User,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

const CITIES_RDC = [
  "Kinshasa",
  "Lubumbashi",
  "Goma",
  "Bukavu",
  "Mbuji-Mayi",
  "Kisangani",
  "Matadi",
  "Kananga",
  "Kolwezi",
  "Autre ville en RDC",
];

const CATEGORIES = [
  { id: "Santé", label: "Santé & Chirurgie", desc: "Hospitalisation, médicaments, opération" },
  { id: "Éducation", label: "Éducation", desc: "Frais scolaires, minerval, fournitures" },
  { id: "Urgence", label: "Urgence & Sinistre", desc: "Incendie, inondation, abri d'urgence" },
  { id: "Entrepreneuriat", label: "Relance d'activité", desc: "Micro-projet, équipement de travail" },
];

export default function RequestHelpModal({ isOpen = true, onClose }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Profil, 2: Détails, 3: Preuves & Validation
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState([]);
  const [coverPreview, setCoverPreview] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "Kinshasa",
    beneficiaryRelation: "Pour moi-même",
    category: "Santé",
    title: "",
    targetAmount: "",
    currency: "USD",
    institutionName: "",
    story: "",
    acceptTerms: false,
  });

  // Bloque le scroll de l'arrière-plan lorsque la modale est ouverte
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

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate(-1); // Retour à la page précédente si utilisé comme route
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const selected = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selected]);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) {
      alert("Veuillez joindre au moins un justificatif officiel (pièce d'identité, devis ou facture).");
      return;
    }
    if (!formData.acceptTerms) {
      alert("Veuillez accepter la charte de transparence de Tosunga Ye.");
      return;
    }

    setLoading(true);
    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => payload.append(key, String(value)));
      files.forEach((file) => payload.append("documents", file));

      // await fetch("http://localhost:5000/api/campaigns", { method: "POST", body: payload });

      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 1000);
    } catch {
      setLoading(false);
      alert("Une erreur est survenue lors de l'envoi du dossier.");
    }
  };

  if (!isOpen) return null;

  return (
    // z-[9999] et fixed inset-0 garantissent que la modale passe AU-DESSUS de MobileBottomNav
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ type: "spring", damping: 28, stiffness: 260 }}
      className="fixed inset-0 z-[9999] bg-neutral-50 flex flex-col h-[100dvh] w-full overflow-hidden"
    >
      {/* 1. HEADER FIXE DE LA MODALE */}
      <header className="bg-tosunga-white border-b border-neutral-200 px-4 sm:px-8 py-3.5 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la modale"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-tosunga-black transition-colors"
          >
            <X size={20} />
          </button>
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-tosunga-green uppercase tracking-wider">
              <Sparkles size={13} /> Tosunga Ye RDC
            </div>
            <h1 className="font-serif text-base sm:text-lg font-bold text-tosunga-black leading-tight">
              {submitted ? "Dossier enregistré" : "Lancer un appel à l'aide"}
            </h1>
          </div>
        </div>

        {/* Raccourcis discrets sur desktop / tablette */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/comment-ca-marche"
            onClick={handleClose}
            className="text-xs font-semibold text-neutral-600 hover:text-tosunga-black px-3 py-2 rounded-lg hover:bg-neutral-100 flex items-center gap-1.5 transition-colors"
          >
            <HelpCircle size={15} className="text-tosunga-green" /> Aide
          </Link>
          <Link
            to="/transparence"
            onClick={handleClose}
            className="text-xs font-semibold text-neutral-600 hover:text-tosunga-black px-3 py-2 rounded-lg hover:bg-neutral-100 flex items-center gap-1.5 transition-colors"
          >
            <ShieldCheck size={15} className="text-tosunga-green" /> Transparence
          </Link>
        </div>

        {/* Badge étape sur mobile */}
        {!submitted && (
          <div className="text-xs font-bold bg-tosunga-black text-tosunga-white px-3 py-1.5 rounded-full">
            Étape {step}/3
          </div>
        )}
      </header>

      {/* BARRE DE PROGRESSION ULTRA-FINE SOUS LE HEADER */}
      {!submitted && (
        <div className="w-full h-1.5 bg-neutral-200 shrink-0">
          <motion.div
            className="h-full bg-tosunga-green"
            initial={{ width: "33.33%" }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      {/* 2. CORPS DE LA MODALE (ZONE SCROLLABLE) */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            /* ÉCRAN DE CONFIRMATION */
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-tosunga-white p-6 sm:p-10 rounded-3xl border border-neutral-200 text-center shadow-sm space-y-6 my-auto"
            >
              <div className="w-20 h-20 bg-tosunga-greenLight text-tosunga-green rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={44} />
              </div>

              <div className="space-y-2">
                <span className="bg-tosunga-black text-tosunga-white text-[11px] font-bold px-3 py-1 rounded-full uppercase">
                  Dossier #TSY-{Math.floor(1000 + Math.random() * 9000)}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black pt-2">
                  Votre appel à l'aide est en cours d'audit
                </h2>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Merci <strong>{formData.fullName}</strong>. Notre équipe en RDC vérifie vos justificatifs sous <strong>24 heures</strong> avant d'activer la collecte Mobile Money.
                </p>
              </div>

              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 text-left text-xs space-y-2 text-neutral-700">
                <p>• Notification envoyée par SMS / WhatsApp au <strong>{formData.phone}</strong>.</p>
                <p>• Fonds versés directement à <strong>{formData.institutionName || "l'établissement concerné"}</strong>.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/cagnottes"
                  onClick={handleClose}
                  className="flex-1 bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold py-3.5 px-5 rounded-xl transition-colors text-sm text-center"
                >
                  Voir les causes urgentes
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold py-3.5 px-5 rounded-xl transition-colors text-sm"
                >
                  Retour à l'accueil
                </button>
              </div>
            </motion.div>
          ) : (
            /* FORMULAIRE EN 3 ÉTAPES */
            <form id="request-help-form" onSubmit={handleSubmit} className="space-y-6 pb-8">
                            {/* Indicateurs d'étapes visuels */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                {[
                  { num: 1, label: "Identité" },
                  { num: 2, label: "Le besoin" },
                  { num: 3, label: "Justificatifs" },
                ].map((item) => (
                  <div
                    key={item.num}
                    className={`p-3 rounded-2xl border transition-all flex items-center gap-2.5 ${
                      step === item.num
                        ? "bg-tosunga-white border-tosunga-black shadow-sm"
                        : step > item.num
                        ? "bg-tosunga-greenLight/40 border-tosunga-green/30 text-tosunga-green"
                        : "bg-neutral-100/70 border-transparent text-neutral-400"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                        step === item.num
                          ? "bg-tosunga-black text-tosunga-white"
                          : step > item.num
                          ? "bg-tosunga-green text-tosunga-white"
                          : "bg-neutral-200 text-neutral-500"
                      }`}
                    >
                      {step > item.num ? "✓" : item.num}
                    </span>
                    <span className="text-xs sm:text-sm font-bold truncate">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {/* ÉTAPE 1 : PROFIL & LOCALISATION */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="bg-tosunga-white p-5 sm:p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-5"
                  >
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-tosunga-black">
                        Qui demande de l'aide ?
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                        Ces informations permettent à notre équipe de vous contacter rapidement.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                          Nom complet du demandeur *
                        </label>
                        <div className="relative">
                          <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="text"
                            required
                            placeholder="Ex: Jean-Baptiste Mukendi"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 focus:border-tosunga-black focus:ring-1 focus:ring-tosunga-black outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                            Téléphone (WhatsApp / Mobile Money) *
                          </label>
                          <div className="relative">
                            <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <input
                              type="tel"
                              required
                              placeholder="+243 81 000 0000"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 focus:border-tosunga-black focus:ring-1 focus:ring-tosunga-black outline-none text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                            Ville en RDC *
                          </label>
                          <div className="relative">
                            <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                            <select
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-sm bg-white"
                            >
                              {CITIES_RDC.map((city) => (
                                <option key={city} value={city}>
                                  {city}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                          Vous faites cette demande :
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {["Pour moi-même", "Pour un proche / tiers"].map((rel) => (
                            <button
                              key={rel}
                              type="button"
                              onClick={() => setFormData({ ...formData, beneficiaryRelation: rel })}
                              className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                                formData.beneficiaryRelation === rel
                                  ? "border-tosunga-black bg-tosunga-black text-tosunga-white"
                                  : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300"
                              }`}
                            >
                              {rel}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ÉTAPE 2 : DÉTAILS DE LA CAUSE */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="bg-tosunga-white p-5 sm:p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-5"
                  >
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-tosunga-black">
                        Détails de votre besoin
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                        Soyez précis pour inspirer confiance aux donateurs locaux et de la diaspora.
                      </p>
                    </div>

                    {/* Sélection de catégorie en cartes */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-2">
                        Catégorie d'urgence *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, category: cat.id })}
                            className={`p-3.5 rounded-2xl border text-left transition-all ${
                              formData.category === cat.id
                                ? "border-tosunga-green bg-tosunga-greenLight/30 ring-1 ring-tosunga-green"
                                : "border-neutral-200 hover:border-neutral-300"
                            }`}
                          >
                            <div className="font-bold text-sm text-tosunga-black">{cat.label}</div>
                            <div className="text-xs text-neutral-500 mt-0.5">{cat.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                        Titre de l'appel à l'aide *
                      </label>
                                            <input
                        type="text"
                        required
                        placeholder="Ex: Opération chirurgicale urgente pour maman à Kinshasa"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                          Montant nécessaire *
                        </label>
                        <div className="flex">
                          <input
                            type="number"
                            required
                            min="10"
                            placeholder="500"
                            value={formData.targetAmount}
                            onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                            className="w-full px-4 py-3 rounded-l-xl border border-r-0 border-neutral-300 focus:border-tosunga-black outline-none text-sm"
                          />
                          <select
                            value={formData.currency}
                            onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                            className="px-3 py-3 rounded-r-xl border border-neutral-300 bg-neutral-100 font-bold text-sm outline-none"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="CDF">CDF (FC)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                          Établissement bénéficiaire *
                        </label>
                        <div className="relative">
                          <Building2 size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="text"
                            required
                            placeholder="Ex: Clinique Ngaliema / UNIKIN"
                            value={formData.institutionName}
                            onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                        Expliquez votre situation *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Décrivez le contexte, l'urgence et comment les fonds seront utilisés..."
                        value={formData.story}
                        onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                        className="w-full p-4 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-sm resize-none"
                      />
                    </div>
                  </motion.div>
                )}

                {/* ÉTAPE 3 : PREUVES & VALIDATION */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="bg-tosunga-white p-5 sm:p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-6"
                  >
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-tosunga-black">
                        Justificatifs & Photo
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                        La transparence garantit 3x plus de dons. Vos documents officiels restent confidentiels.
                      </p>
                    </div>

                    {/* Photo de couverture */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-2">
                        Photo illustrant la situation (Optionnel)
                      </label>
                      <label className="flex items-center justify-center border-2 border-dashed border-neutral-300 hover:border-tosunga-black rounded-2xl p-4 cursor-pointer transition-colors bg-neutral-50 overflow-hidden">
                        {coverPreview ? (
                          <img src={coverPreview} alt="Aperçu" className="h-36 w-full object-cover rounded-xl" />
                        ) : (
                          <div className="flex items-center gap-3 text-neutral-600 py-2">
                            <ImageIcon size={24} className="text-tosunga-green" />
                            <span className="text-xs sm:text-sm font-semibold">Ajouter une photo principale</span>
                          </div>
                        )}
                        <input type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
                      </label>
                    </div>

                    {/* Documents justificatifs */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-2">
                        Preuves officielles (Carte d'électeur, devis médical, facture) *
                      </label>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-tosunga-green/50 bg-tosunga-greenLight/20 hover:bg-tosunga-greenLight/40 rounded-2xl p-6 cursor-pointer transition-colors text-center">
                        <UploadCloud size={32} className="text-tosunga-green mb-2" />
                        <span className="text-sm font-bold text-tosunga-black">
                          Cliquez pour importer vos documents
                        </span>
                        <span className="text-xs text-neutral-500 mt-1">PDF, JPG ou PNG (Max 10 Mo)</span>
                        <input
                          type="file"
                          multiple
                          accept=".pdf,image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>

                      {/* Liste des fichiers ajoutés */}
                      {files.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {files.map((file, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between bg-neutral-100 px-3.5 py-2.5 rounded-xl text-xs"
                            >
                              <div className="flex items-center gap-2 truncate pr-2">
                                <FileCheck size={16} className="text-tosunga-green shrink-0" />
                                <span className="font-medium truncate">{file.name}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="text-red-500 hover:text-red-700 p-1"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Acceptation de la charte */}
                    <label className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptTerms}
                        onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                        className="mt-1 w-4 h-4 accent-tosunga-green rounded"
                      />
                      <span className="text-xs text-neutral-700 leading-relaxed">
                        Je certifie sur l'honneur l'exactitude des informations fournies et j'accepte que les fonds soient versés directement à l'établissement bénéficiaire selon la <strong>Charte de Transparence Tosunga Ye</strong>.
                      </span>
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          )}
        </div>
      </main>

      {/* 3. BARRE D'ACTION FIXE EN BAS (REMPLACE VISUELLEMENT MobileBottomNav) */}
      {!submitted && (
        <footer className="bg-tosunga-white border-t border-neutral-200 px-4 sm:px-8 py-4 shrink-0 z-20">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-3.5 rounded-xl border border-neutral-300 hover:bg-neutral-100 text-tosunga-black font-bold text-sm flex items-center gap-2 transition-colors"
              >
                <ArrowLeft size={16} /> Précédent
              </button>
            ) : (
              <div />
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-5 py-3.5 rounded-xl bg-tosunga-green hover:bg-tosunga-green/90 text-tosunga-white font-bold text-sm flex items-center gap-2 transition-colors"
              >
                Suivant <ArrowRight size={16} />
              </button>
            ) : (
              <div />
            )}
            {step === 3 && (
              <button
                type="submit"
                className="px-5 py-3.5 rounded-xl bg-tosunga-green hover:bg-tosunga-green/90 text-tosunga-white font-bold text-sm flex items-center gap-2 transition-colors"
              >
                Soumettre
              </button>
            )}
            </div>
        </footer>
      )}
    </motion.div>
  );
}