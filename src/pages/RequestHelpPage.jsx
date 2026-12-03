import { useState } from "react";
import { Link } from "react-router-dom";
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

export default function RequestHelpPage() {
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

      // Appel API Backend (à décommenter une fois le serveur lancé)
      // await fetch("http://localhost:5000/api/campaigns", { method: "POST", body: payload });

      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1000);
    } catch {
      setLoading(false);
      alert("Une erreur est survenue lors de l'envoi du dossier.");
    }
  };

  // Écran de confirmation après soumission
  if (submitted) {
    return (
      <div className="min-h-[80vh] bg-neutral-50 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-lg w-full bg-tosunga-white p-8 sm:p-10 rounded-3xl border-2 border-tosunga-black text-center shadow-xl space-y-6"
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
              Merci <strong>{formData.fullName}</strong>. Notre équipe en RDC vérifie vos justificatifs sous <strong>24 heures</strong> avant de publier votre cagnotte et d'activer la collecte Mobile Money.
            </p>
          </div>

          <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 text-left text-xs space-y-1.5 text-neutral-700">
            <p>• Vous recevrez une notification SMS / WhatsApp au <strong>{formData.phone}</strong>.</p>
            <p>• Les dons seront versés directement à <strong>{formData.institutionName || "l'établissement concerné"}</strong>.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/cagnottes"
              className="flex-1 bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold py-3.5 px-5 rounded-xl transition-colors text-sm"
            >
              Voir les causes urgentes
            </Link>
            <Link
              to="/transparence"
              className="flex-1 bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold py-3.5 px-5 rounded-xl transition-colors text-sm"
            >
              Notre transparence
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Bandeau supérieur d'information & liens rapides */}
        <div className="bg-tosunga-black text-tosunga-white rounded-3xl p-6 sm:p-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-tosunga-green uppercase tracking-wider">
              <Sparkles size={15} /> Solidarité RDC & Diaspora
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              Publiez votre besoin et mobilisez la solidarité
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm">
              Remplissez ce formulaire en 3 étapes simples. Chaque dossier validé est ouvert aux dons via M-Pesa, Airtel Money, Orange Money et cartes bancaires internationales.
            </p>
          </div>

          {/* Liens de redirection utiles demandés */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/comment-ca-marche"
              className="bg-neutral-900 hover:bg-neutral-800 text-tosunga-white border border-neutral-700 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <HelpCircle size={15} className="text-tosunga-green" />
              Comment ça marche
            </Link>
            <Link
              to="/transparence"
              className="bg-neutral-900 hover:bg-neutral-800 text-tosunga-white border border-neutral-700 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck size={15} className="text-tosunga-green" />
              Transparence
            </Link>
            <Link
              to="/cagnottes"
              className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Heart size={15} />
              Causes urgentes
            </Link>
          </div>
        </div>

        {/* Barre de progression des 3 étapes (Stepper) */}
        <div className="bg-tosunga-white p-4 sm:p-5 rounded-2xl border border-neutral-200 shadow-sm mb-8">
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { num: 1, title: "Identité & Lieu" },
              { num: 2, title: "Histoire & Objectif" },
              { num: 3, title: "Preuves & Envoi" },
            ].map((item) => {
              const active = step === item.num;
              const done = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setStep(item.num)}
                  className={`flex items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "border-tosunga-green bg-tosunga-greenLight text-tosunga-black"
                      : done
                      ? "border-neutral-200 bg-neutral-100 text-tosunga-green"
                      : "border-transparent text-neutral-400"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      active || done
                        ? "bg-tosunga-green text-tosunga-white"
                        : "bg-neutral-200 text-neutral-600"
                    }`}
                  >
                    {done ? "✓" : item.num}
                  </span>
                  <span className="text-xs sm:text-sm font-bold truncate">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille Principale : Formulaire (2/3) + Aperçu en direct (1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Colonne Formulaire */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-tosunga-white p-6 sm:p-8 rounded-3xl border border-neutral-200 shadow-sm"
          >
                          {/* ÉTAPE 1 : IDENTITÉ & LOCALISATION */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-extrabold text-tosunga-black">
                      1. Qui porte cette demande d'aide ?
                    </h2>
                    <p className="text-xs text-neutral-500 mt-1">
                      Ces coordonnées permettent à notre équipe de vérification de vous contacter rapidement.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Nom complet du demandeur *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Ex: Patience Mukendi"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Numéro Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+243 81 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Ville / Province en RDC *
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black bg-white focus:outline-none focus:border-tosunga-green"
                      >
                        {CITIES_RDC.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Vous demandez de l'aide pour :
                      </label>
                      <select
                        value={formData.beneficiaryRelation}
                        onChange={(e) =>
                          setFormData({ ...formData, beneficiaryRelation: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black bg-white focus:outline-none focus:border-tosunga-green"
                      >
                        <option value="Pour moi-même">Moi-même</option>
                        <option value="Un membre de ma famille">Un membre de ma famille</option>
                        <option value="Un proche / voisin">Un proche ou voisin en détresse</option>
                        <option value="Une association / orphelinat">Un orphelinat / association</option>
                      </select>
                    </div>
                  </div>

                  {/* Sélection visuelle de catégorie */}
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-2">
                      Catégorie de l'urgence *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {CATEGORIES.map((cat) => (
                        <button
                          type="button"
                          key={cat.id}
                          onClick={() => setFormData({ ...formData, category: cat.id })}
                          className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                            formData.category === cat.id
                              ? "border-tosunga-green bg-tosunga-greenLight"
                              : "border-neutral-200 hover:border-tosunga-black"
                          }`}
                        >
                          <p className="font-bold text-sm text-tosunga-black">{cat.label}</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{cat.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        if (!formData.fullName || !formData.phone) {
                          alert("Veuillez renseigner votre nom complet et votre numéro de téléphone.");
                          return;
                        }
                        nextStep();
                      }}
                      className="w-full sm:w-auto bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Continuer vers l'histoire <ArrowRight size={18} className="text-tosunga-green" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ÉTAPE 2 : HISTOIRE, MONTANT & ÉTABLISSEMENT */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-extrabold text-tosunga-black">
                      2. Expliquez votre besoin et le montant exact
                    </h2>
                    <p className="text-xs text-neutral-500 mt-1">
                      Un récit clair et sincère augmente de 3x les chances d'atteindre votre objectif.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                      Titre court et clair de votre appel *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Ex: Opération chirurgicale urgente pour mon père à Kinshasa"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Montant exact nécessaire *
                      </label>
                      <input
                        type="number"
                        required
                        min={10}
                        value={formData.targetAmount}
                        onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                        placeholder="Ex: 500"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm font-bold text-tosunga-black focus:outline-none focus:border-tosunga-green"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                        Devise
                      </label>
                      <select
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm font-bold text-tosunga-black bg-white"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="CDF">CDF (FC)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                      Nom de l'hôpital, école ou fournisseur bénéficiaire *
                    </label>
                    <div className="relative">
                      <Building2 size={17} className="absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="text"
                        required
                        value={formData.institutionName}
                        onChange={(e) =>
                          setFormData({ ...formData, institutionName: e.target.value })
                        }
                        placeholder="Ex: Hôpital Général de Kinshasa / Complexe Scolaire..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                      Votre histoire complète *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.story}
                      onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                      placeholder="Décrivez la situation, l'urgence médicale ou sociale et comment l'argent sera utilisé..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-tosunga-black focus:outline-none focus:border-tosunga-green"
                    />
                  </div>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between gap-3">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3.5 rounded-xl border border-neutral-300 font-bold text-sm text-neutral-700 hover:bg-neutral-100 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft size={16} /> Retour
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!formData.title || !formData.targetAmount || !formData.story) {
                          alert("Veuillez remplir le titre, le montant et votre histoire.");
                          return;
                        }
                        nextStep();
                      }}
                      className="bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-bold px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Continuer vers les preuves <ArrowRight size={18} className="text-tosunga-green" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ÉTAPE 3 : JUSTIFICATIFS & SOUMISSION FINALE */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-extrabold text-tosunga-black">
                      3. Justificatifs & Photo de couverture
                    </h2>
                    <p className="text-xs text-neutral-500 mt-1">
                      La vérification des preuves garantit la confiance des donateurs et des partenaires.
                    </p>
                  </div>

                  {/* Photo de couverture */}
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                      Photo illustrant votre situation (Visible publiquement)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverChange}
                      className="block w-full text-xs text-neutral-600 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-neutral-100 file:text-tosunga-black hover:file:bg-neutral-200 cursor-pointer"
                    />
                  </div>

                  {/* Upload des justificatifs confidentiels */}
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                      Documents justificatifs obligatoires (Confidentiels — Audit Tosunga Ye) *
                    </label>
                    <label className="block border-2 border-dashed border-neutral-300 rounded-2xl p-6 text-center hover:border-tosunga-green transition-colors cursor-pointer bg-neutral-50">
                      <UploadCloud className="mx-auto text-tosunga-green mb-2" size={32} />
                      <p className="text-sm font-bold text-tosunga-black">
                        Ajouter pièce d'identité + Devis / Facture officielle
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">
                        PDF, JPG ou PNG acceptés (Max 10 Mo par fichier)
                      </p>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>

                    {files.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {files.map((file, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between bg-tosunga-greenLight px-3.5 py-2.5 rounded-xl text-xs font-semibold text-tosunga-black"
                          >
                            <span className="flex items-center gap-2 truncate">
                              <FileCheck size={16} className="text-tosunga-green shrink-0" />
                              <span className="truncate">{file.name}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile(idx)}
                              className="text-neutral-500 hover:text-red-600 p-1 cursor-pointer"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Case d'engagement transparence */}
                  <label className="flex items-start gap-3 bg-neutral-50 p-4 rounded-2xl border border-neutral-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.acceptTerms}
                      onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                      className="mt-1 accent-tosunga-green w-4 h-4 cursor-pointer"
                    />
                    <span className="text-xs text-neutral-700 leading-relaxed">
                      Je certifie l'exactitude des informations fournies et j'accepte que{" "}
                      <strong>Tosunga Ye</strong> verse directement les fonds collectés à{" "}
                      <strong>{formData.institutionName || "l'établissement concerné"}</strong> conformément à la{" "}
                      <Link to="/transparence" className="text-tosunga-green font-bold underline">
                        charte de transparence
                      </Link>
                      .
                    </span>
                  </label>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between gap-3">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-4 rounded-xl border border-neutral-300 font-bold text-sm text-neutral-700 hover:bg-neutral-100 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft size={16} /> Retour
                    </button>
                                                     <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-tosunga-green hover:bg-tosunga-greenDark disabled:opacity-60 text-tosunga-white font-extrabold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      {loading ? "Envoi du dossier..." : "Soumettre ma demande pour vérification"}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}
          </form>


          {/* Colonne Droite : Aperçu en direct de la future cagnotte */}
          <div className="lg:col-span-1 space-y-4 lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Aperçu en direct de votre cagnotte
            </p>

            <div className="bg-tosunga-white rounded-3xl border-2 border-tosunga-black overflow-hidden shadow-md">
              <div className="relative h-44 bg-neutral-900 flex items-center justify-center">
                {coverPreview ? (
                  <img src={coverPreview} alt="Aperçu" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <Heart className="mx-auto text-tosunga-green mb-1" size={28} />
                    <p className="text-[11px] text-neutral-400">
                      Votre photo apparaîtra ici
                    </p>
                  </div>
                )}
                                <span className="absolute top-3 left-3 bg-tosunga-black text-tosunga-white text-[10px] font-bold px-3 py-1 rounded-full">
                  {formData.category} • {formData.city}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <h3 className="font-bold text-base text-tosunga-black line-clamp-2">
                  {formData.title || "Titre de votre appel à l'aide..."}
                </h3>

                <div>
                  <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
                    <div className="bg-tosunga-green h-2 rounded-full w-[12%]" />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-extrabold text-tosunga-black">
                      0 {formData.currency}
                    </span>
                    <span className="text-neutral-500">
                      Objectif :{" "}
                      <strong className="text-tosunga-black">
                        {formData.targetAmount || "0"} {formData.currency}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-tosunga-green" /> {formData.city}
                  </span>
                  <span className="flex items-center gap-1 text-tosunga-green font-bold">
                    <Lock size={12} /> Audit 24h
                  </span>
                </div>
              </div>
            </div>

            {/* Encart de réassurance */}
            <div className="bg-tosunga-greenLight border border-tosunga-green/20 p-4 rounded-2xl text-xs text-tosunga-black space-y-1.5">
              <p className="font-bold flex items-center gap-1.5 text-tosunga-green">
                <ShieldCheck size={16} /> 0 % prélevé sur votre objectif
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Si vous demandez <strong>{formData.targetAmount || "500"} {formData.currency}</strong>, vous recevez l'intégralité de cette somme. Les frais de plateforme et Mobile Money sont ajoutés à la contribution du donateur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
