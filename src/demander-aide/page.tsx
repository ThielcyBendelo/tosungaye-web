"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";

export default function RequestHelpPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "Kinshasa",
    category: "Santé",
    title: "",
    targetAmount: "",
    currency: "USD",
    story: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation d'envoi (à connecter à votre API /api/campaigns + Supabase Storage)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-tosunga-white p-8 rounded-3xl border-2 border-tosunga-black text-center shadow-lg"
        >
          <div className="w-16 h-16 bg-tosunga-greenLight text-tosunga-green rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={36} />
          </div>
          <h2 className="text-2xl font-extrabold text-tosunga-black mb-2">
            Dossier envoyé avec succès !
          </h2>
          <p className="text-neutral-600 text-sm mb-6">
            L'équipe de vérification de <strong>Tosunga Ye</strong> va examiner vos justificatifs sous 24h avant de publier votre appel aux dons.
          </p>
          <a
            href="/"
            className="inline-block w-full bg-tosunga-black text-tosunga-white font-bold py-3 rounded-xl hover:bg-neutral-800 transition-colors"
          >
            Retour à l'accueil
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full uppercase">
            Solidarité RDC
          </span>
          <h1 className="text-3xl font-extrabold text-tosunga-black mt-3">
            Lancer un appel à l'aide sur Tosunga Ye
          </h1>
          <p className="text-neutral-600 mt-2">
            Expliquez votre situation avec précision. Pour protéger les donateurs, chaque demande est vérifiée par notre équipe avant publication.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-tosunga-white p-6 sm:p-10 rounded-3xl border border-neutral-200 shadow-sm space-y-6"
        >
          {/* Section 1 : Identité */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-tosunga-black border-b border-neutral-100 pb-2">
              1. Vos informations de contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Ex: Jean-Luc Kabila"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Téléphone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+243 81 000 0000"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
                />
              </div>
            </div>
          </div>

          {/* Section 2 : Détails de l'urgence */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-tosunga-black border-b border-neutral-100 pb-2">
              2. Détails de la demande
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Catégorie *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black bg-white focus:outline-none focus:border-tosunga-green"
                >
                  <option value="Santé">Santé / Opération médicale</option>
                  <option value="Éducation">Frais scolaires / Universitaires</option>
                  <option value="Urgence">Sinistre / Urgence familiale</option>
                  <option value="Entrepreneuriat">Relance petite activité</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Ville / Province *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Titre de votre appel *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ex: Aide pour les frais d'hospitalisation de mon fils à Lubumbashi"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-bold text-neutral-700 mb-1">Montant nécessaire *</label>
                <input
                  type="number"
                  required
                  min={10}
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  placeholder="Ex: 500"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Devise</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black bg-white font-bold"
                >
                  <option value="USD">USD ($)</option>
                  <option value="CDF">CDF (FC)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Votre histoire complète *</label>
              <textarea
                rows={5}
                required
                value={formData.story}
                onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                placeholder="Racontez votre situation, à quoi servira exactement l'argent et l'urgence..."
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-tosunga-black focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          {/* Section 3 : Preuves (Obligatoire pour la confiance) */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-tosunga-black border-b border-neutral-100 pb-2">
              3. Justificatifs obligatoires
            </h2>
            <div className="border-2 border-dashed border-neutral-300 rounded-2xl p-6 text-center hover:border-tosunga-green transition-colors cursor-pointer bg-neutral-50">
              <UploadCloud className="mx-auto text-tosunga-green mb-2" size={32} />
              <p className="text-sm font-bold text-tosunga-black">
                Cliquez pour ajouter votre pièce d'identité et la facture / devis
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Formats acceptés : PDF, JPG, PNG (Max 10 Mo)
              </p>
              <input type="file" multiple className="hidden" />
            </div>

            <div className="flex items-start gap-2.5 bg-tosunga-greenLight p-3.5 rounded-xl text-xs text-tosunga-black">
              <ShieldAlert size={18} className="text-tosunga-green shrink-0 mt-0.5" />
              <p>
                <strong>Engagement Tosunga Ye :</strong> Les fonds collectés sont versés directement à l'établissement concerné (hôpital, école, fournisseur) sur présentation de facture.
              </p>
            </div>
          </div>

                    <button
            type="submit"
            disabled={loading}
            className="w-full bg-tosunga-black hover:bg-neutral-800 disabled:opacity-60 text-tosunga-white font-extrabold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            {loading ? "Envoi du dossier..." : "Soumettre ma demande pour vérification"}
            <ArrowRight size={18} className="text-tosunga-green" />
          </button>
        </form>
      </div>
    </div>
  );
}

