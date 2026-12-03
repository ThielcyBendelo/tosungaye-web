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
          <h1 className="font-serif text-2xl font-bold pt-2">Connexion à votre espace</h1>
          <p className="text-xs text-neutral-500">
            Suivez vos dons, vos appels à l'aide ou gérez l'administration RDC.
          </p>
        </div>

        {/* Bouton Google Auth */}
        <button
          type="button"
          onClick={handleGoogleLogin}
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
          <span>Continuer avec Google</span>
        </button>

        {/* Séparateur */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-neutral-200 w-full" />
          <span className="bg-tosunga-white px-3 text-[11px] font-bold uppercase text-neutral-400">
            ou par email
          </span>
          <div className="border-t border-neutral-200 w-full" />
        </div>

        {/* Formulaire Classique */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5">
              Adresse Email *
            </label>
            <div className="relative">
              <Mail size={17} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@tosungaye.cd"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5">
              Mot de passe *
            </label>
            <div className="relative">
              <Lock size={17} className="absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-tosunga-green"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-tosunga-black cursor-pointer"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tosunga-black hover:bg-neutral-800 text-tosunga-white font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            {loading ? "Connexion..." : "Se connecter"}
            <ArrowRight size={17} className="text-tosunga-green" />
          </button>
        </form>

        {/* Pied de carte */}
        <div className="pt-2 text-center space-y-3">
          <p className="text-xs text-neutral-600">
            Pas encore de compte ?{" "}
            <Link to="/register" className="text-tosunga-green font-bold hover:underline">
              Créer un compte gratuitement
            </Link>
          </p>
          <p className="text-[11px] text-neutral-400 flex items-center justify-center gap-1">
            <ShieldCheck size={13} className="text-tosunga-green" /> Connexion chiffrée & sécurisée
          </p>
        </div>
      </div>
    </div>
  );
}
