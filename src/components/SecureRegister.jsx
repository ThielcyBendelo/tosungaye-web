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
  Eye,
  EyeOff,
  MapPin,
  Globe,
} from "lucide-react";


export default function SecureRegister() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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

  // Calcul simple de la force du mot de passe pour guider l'utilisateur
  const pwdLength = (formData.password || "").length;
  const pwdStrength =
    pwdLength === 0
      ? 0
      : pwdLength < 6
      ? 1
      : pwdLength < 9
      ? 2
      : 3;


  return (
    <div className="min-h-[calc(100dvh-56px)] sm:min-h-screen bg-tosunga-white sm:bg-neutral-50 flex flex-col sm:items-center sm:justify-center px-4 sm:px-6 py-6 sm:py-12 pb-20 sm:pb-12 text-tosunga-black">
      <div className="max-w-md w-full mx-auto bg-tosunga-white rounded-none sm:rounded-3xl border-0 sm:border-2 sm:border-tosunga-black p-0 sm:p-8 sm:shadow-xl space-y-4 sm:space-y-5">
        {/* Logo & Titre compacts */}
        <div className="hidden  text-left sm:text-center space-y-1.5">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="bg-tosunga-black text-tosunga-green p-2 rounded-xl">
              <HeartHandshake size={20} />
            </div>
            {/* <span className="text-xl font-extrabold tracking-tight">
              Tosunga<span className="text-tosunga-green">Ye</span>
            </span> */}
          </Link>
          <h1 className="font-serif text-xl sm:text-2xl font-bold pt-1 leading-tight">
            Rejoindre Tosunga Ye
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Créez votre compte pour soutenir des causes ou lancer un appel solidaire en RDC.
          </p>
        </div>

        {/* Bouton Inscription Google Auth compact */}
        <button
          type="button"
          onClick={handleGoogleRegister}
          disabled={loading}
          className="w-full bg-tosunga-white hover:bg-neutral-50 text-tosunga-black font-bold text-xs sm:text-sm py-2.5 sm:py-3 px-4 rounded-xl border border-neutral-300 hover:border-tosunga-black flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
          <span className="bg-tosunga-white px-2.5 text-[10px] font-bold uppercase text-neutral-400 whitespace-nowrap">
            ou avec vos coordonnées
          </span>
          <div className="border-t border-neutral-200 w-full" />
        </div>

                {/* Formulaire d'inscription */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-neutral-700 mb-1">
              Nom complet *
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Ex: Jean-Luc Kabila"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                Téléphone / WhatsApp *
              </label>
              <div className="relative">
                <Phone
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+243 81 000 0000"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                Email *
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="votre@email.com"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                />
              </div>
            </div>
          </div>

                    {/* Localisation : Pays & Ville */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                Pays *
              </label>
              <div className="relative">
                <Globe
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <select
                  required
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-tosunga-green"
                >
                  <option value="RD Congo">🇨🇩 RD Congo</option>
                  <option value="Congo-Brazzaville">🇨🇬 Congo-Brazzaville</option>
                  <option value="France">🇫🇷 France (Diaspora)</option>
                  <option value="Belgique">🇧🇪 Belgique (Diaspora)</option>
                  <option value="Canada">🇨🇦 Canada (Diaspora)</option>
                  <option value="États-Unis">🇺🇸 États-Unis (Diaspora)</option>
                  <option value="Afrique du Sud">🇿🇦 Afrique du Sud</option>
                  <option value="Autre pays">🌍 Autre pays</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                Ville *
              </label>
              <div className="relative">
                <MapPin
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  type="text"
                  required
                  list="rdc-cities"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  placeholder="Ex: Kinshasa, Lubumbashi..."
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
                />
                <datalist id="rdc-cities">
                  <option value="Kinshasa" />
                  <option value="Lubumbashi" />
                  <option value="Goma" />
                  <option value="Bukavu" />
                  <option value="Mbuji-Mayi" />
                  <option value="Kisangani" />
                  <option value="Matadi" />
                  <option value="Kolwezi" />
                  <option value="Kananga" />
                  <option value="Paris" />
                  <option value="Bruxelles" />
                  <option value="Montréal" />
                </datalist>
              </div>
            </div>
          </div>


          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold text-neutral-700">
                Mot de passe *
              </label>
              {pwdStrength > 0 && (
                <span
                  className={`text-[10px] font-bold ${
                    pwdStrength === 1
                      ? "text-red-500"
                      : pwdStrength === 2
                      ? "text-amber-600"
                      : "text-tosunga-green"
                  }`}
                >
                  {pwdStrength === 1
                    ? "Trop court (min. 6)"
                    : pwdStrength === 2
                    ? "Sécurité moyenne"
                    : "Mot de passe fort ✓"}
                </span>
              )}
            </div>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Minimum 6 caractères"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Afficher ou masquer le mot de passe"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-tosunga-black cursor-pointer p-1"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mt-1.5">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-1 rounded-full transition-colors ${
                    pwdStrength >= step
                      ? pwdStrength === 1
                        ? "bg-red-500"
                        : pwdStrength === 2
                        ? "bg-amber-500"
                        : "bg-tosunga-green"
                      : "bg-neutral-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <label className="flex items-start gap-2 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              required
              className="mt-0.5 rounded border-neutral-300 text-tosunga-green focus:ring-tosunga-green"
            />
            <span className="text-[11px] text-neutral-600 leading-snug">
              J'accepte la charte d'audit solidaire et la politique de protection des données de{" "}
              <strong className="text-tosunga-black">Tosunga Ye RDC</strong>.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-xs sm:text-sm"
          >
            <span>{loading ? "Création du compte..." : "Créer mon compte"}</span>
            <ArrowRight size={15} />
          </button>
        </form>

        {/* Pied de carte */}
        <div className="pt-2 border-t border-neutral-100 text-center space-y-2.5">
          <p className="text-xs text-neutral-600">
            Vous avez déjà un compte ?{" "}
            <Link to="/login" className="text-tosunga-green font-bold hover:underline">
              Se connecter
            </Link>
          </p>
          <p className="text-[10px] text-neutral-400 flex items-center justify-center gap-1">
            <ShieldCheck size={12} className="text-tosunga-green" /> Protection des données garantie
          </p>
        </div>
      </div>
    </div>
  );
}
