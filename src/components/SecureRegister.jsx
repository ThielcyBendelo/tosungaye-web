import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartHandshake,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function SecureRegister() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleGoogleRegister = async () => {
    setLoading(true);
    try {
      // Intégration Supabase Google OAuth
      // const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
      // if (error) throw error;

      setTimeout(() => {
        localStorage.setItem("token", "tosungaye-google-session");
        setLoading(false);
        navigate("/");
      }, 800);
    } catch {
      setLoading(false);
      alert("Erreur lors de l'inscription avec Google.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Appel API d'inscription
      setTimeout(() => {
        localStorage.setItem("token", "tosungaye-new-user");
        setLoading(false);
        navigate("/");
      }, 800);
    } catch {
      setLoading(false);
      alert("Erreur lors de la création du compte.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 py-12 text-tosunga-black">
      <div className="max-w-md w-full bg-tosunga-white rounded-3xl border-2 border-tosunga-black p-8 sm:p-10 shadow-xl space-y-6">
        {/* Logo & Titre */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 justify-center">
            <div className="bg-tosunga-black text-tosunga-green p-2.5 rounded-2xl">
              <HeartHandshake size={26} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              Tosunga<span className="text-tosunga-green">Ye</span>
            </span>
          </Link>
          <h1 className="font-serif text-2xl font-bold pt-2">Rejoindre Tosunga Ye</h1>
          <p className="text-xs text-neutral-500">
            Créez votre compte pour soutenir des causes ou lancer un appel solidaire.
          </p>
        </div>

        {/* Bouton Inscription Google Auth */}
        <button
          type="button"
          onClick={handleGoogleRegister}
          disabled={loading}
          className="w-full bg-tosunga-white hover:bg-neutral-50 text-tosunga-black font-bold text-sm py-3.5 px-4 rounded-xl border-2 border-neutral-200 hover:border-tosunga-black flex items-center justify-center gap-3 transition-all cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>S'inscrire avec Google</span>
        </button>

        {/* Séparateur */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-neutral-200 w-full" />
          <span className="bg-tosunga-white px-3 text-[11px] font-bold uppercase text-neutral-400">
            ou avec vos coordonnées
          </span>
          <div className="border-t border-neutral-200 w-full" />
        </div>

        {/* Formulaire d'inscription */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">Nom complet *</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Ex: Jean-Luc Kabila"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              Téléphone / WhatsApp *
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+243 81 000 0000"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">Email *</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="votre@email.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">Mot de passe *</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Minimum 6 caractères"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            {loading ? "Création du compte..." : "Créer mon compte"}
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="pt-2 text-center space-y-3">
          <p className="text-xs text-neutral-600">
            Vous avez déjà un compte ?{" "}
            <Link to="/login" className="text-tosunga-black font-bold underline">
              Se connecter
            </Link>
          </p>
          <p className="text-[11px] text-neutral-400 flex items-center justify-center gap-1">
            <ShieldCheck size={13} className="text-tosunga-green" /> Protection des données garantie
          </p>
        </div>
      </div>
    </div>
  );
}
