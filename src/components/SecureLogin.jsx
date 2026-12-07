import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartHandshake,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function SecureLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      // Intégration Supabase Google OAuth (à décommenter quand votre client Supabase est relié)
      // const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
      // if (error) throw error;

      setTimeout(() => {
        localStorage.setItem("token", "tosungaye-google-session");
        setLoading(false);
        navigate("/dashboard");
      }, 800);
    } catch {
      setLoading(false);
      alert("Erreur lors de la connexion avec Google.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Appel API Backend / Supabase Auth
      setTimeout(() => {
        localStorage.setItem("token", "tosungaye-session-token");
        setLoading(false);
        navigate("/dashboard");
      }, 800);
    } catch {
      setLoading(false);
      alert("Identifiants incorrects.");
    }
  };

    return (
    <div className="min-h-[calc(100dvh-56px)] sm:min-h-screen bg-tosunga-white sm:bg-neutral-50 flex flex-col sm:items-center sm:justify-center px-4 sm:px-6 py-6 sm:py-12 pb-20 sm:pb-12 text-tosunga-black">
      <div className="max-w-md w-full mx-auto bg-tosunga-white rounded-none sm:rounded-3xl border-0 sm:border-2 sm:border-tosunga-black p-0 sm:p-8 sm:shadow-xl space-y-4 sm:space-y-5">
        {/* Logo & Titre compacts */}
        <div className="hidden text-left sm:text-center space-y-1.5">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="bg-tosunga-black text-tosunga-green p-2 rounded-xl">
              <HeartHandshake size={20} />
            </div>
            {/* <span className="text-xl font-extrabold tracking-tight">
              Tosunga<span className="text-tosunga-green">Ye</span>
            </span> */}
          </Link>
          <h1 className="font-serif text-xl sm:text-2xl font-bold pt-1 leading-tight">
            Connexion à votre espace
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Suivez vos dons, vos appels à l'aide ou gérez l'administration RDC.
          </p>
        </div>

        {/* Bouton Google Auth compact */}
        <button
          type="button"
          onClick={handleGoogleLogin}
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
          <span>Continuer avec Google</span>
        </button>

        {/* Séparateur */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-neutral-200 w-full" />
          <span className="bg-tosunga-white px-2.5 text-[10px] font-bold uppercase text-neutral-400 whitespace-nowrap">
            ou par email
          </span>
          <div className="border-t border-neutral-200 w-full" />
        </div>

        {/* Formulaire Classique */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-bold text-neutral-700 mb-1">
              Adresse Email *
            </label>
            <div className="relative">
              <Mail
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@tosungaye.cd"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold text-neutral-700">
                Mot de passe *
              </label>
              <Link
                to="/contact"
                className="text-[11px] font-semibold text-tosunga-green hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-tosunga-green"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Afficher ou masquer le mot de passe"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-tosunga-black cursor-pointer p-1"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tosunga-black hover:bg-tosunga-green text-tosunga-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-xs sm:text-sm"
          >
            <span>{loading ? "Connexion..." : "Se connecter"}</span>
            <ArrowRight size={15} className="text-tosunga-green group-hover:text-white" />
          </button>
        </form>

        {/* Pied de carte */}
        <div className="pt-2 border-t border-neutral-100 text-center space-y-2.5">
          <p className="text-xs text-neutral-600">
            Pas encore de compte ?{" "}
            <Link to="/register" className="text-tosunga-green font-bold hover:underline">
              Créer un compte gratuitement
            </Link>
          </p>
          <p className="text-[10px] text-neutral-400 flex items-center justify-center gap-1">
            <ShieldCheck size={12} className="text-tosunga-green" /> Connexion chiffrée & sécurisée
          </p>
        </div>
      </div>
    </div>
  );
}
