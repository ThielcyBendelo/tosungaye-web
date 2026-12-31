import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Building2, Globe, KeyRound, LogIn, Mail, MapPin, Phone, ShieldCheck, User, UserPlus } from "lucide-react";
import { supabase } from "../lib/supabase";
import { explain, useSession } from "./api";
import { back, checkPassword, google, sendCode, twoStepRequired } from "./auth-helpers";
import { Password } from "./inputs";
import OrgFields from "./OrgFields";
import Loader from "./Loader";
import { button, card, Empty, Field, ghost, input, Page } from "./ui";

const MESSAGES = {
  "Invalid login credentials": "E-mail ou mot de passe incorrect.",
  "Email not confirmed": "Adresse non confirmée : saisissez le code ou cliquez sur le lien reçu par e-mail.",
  "User already registered": "Un compte existe déjà avec cette adresse.",
  "Token has expired or is invalid": "Code incorrect ou expiré.",
};
const friendly = (error) =>
  /rate limit|only request this after|security purposes/i.test(error.message)
    ? "Trop de demandes d'e-mail. Patientez quelques minutes avant de réessayer."
    : MESSAGES[error.message] || explain(error);
const link = "font-semibold text-emerald-700 hover:underline";

const useForm = (initial) => {
  const [form, setForm] = useState(initial);
  return [form, (key) => ({ className: input, value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) })];
};

// Exécute une action et garde l'état « en cours », l'erreur ou le message.
const useAction = () => {
  const [state, setState] = useState({});
  const act = async (action) => {
    if (!supabase) return setState({ error: "La base de données n'est pas configurée (fichier .env)." });
    setState({ busy: true });
    try {
      setState({ notice: await action() });
    } catch (error) {
      setState({ error: friendly(error) });
    }
  };
  return [state, act];
};

const Status = ({ state }) => (
  <>
    {state.error && <p role="alert" className="anim-page rounded-xl bg-red-500/10 p-3 text-sm text-red-600">{state.error}</p>}
    {state.notice && <p role="status" className="anim-page rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{state.notice}</p>}
  </>
);

const Shell = ({ icon, title, intro, children, footer }) => {
  const Icon = icon;
  return (
    <Page narrow title={title} intro={intro}>
      <div className={`${card} anim-sheet p-5 sm:p-7 space-y-4 shadow-xl shadow-black/5`}>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white"><Icon size={26} /></span>
        {children}
      </div>
      {footer && <div className="mt-4 text-sm text-center text-neutral-600 space-y-2">{footer}</div>}
    </Page>
  );
};

const Submit = ({ state, children }) => (
  <>
  {state.busy && <Loader full label="Connexion en cours…" />}
  <button type="submit" className={`${button} w-full group`} disabled={state.busy}>
    {state.busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : null}
    {state.busy ? "Patientez…" : children}
    {!state.busy && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
  </button>
  </>
);

function GoogleButton({ state, act }) {
  return (
    <>
      <button type="button" className={`${ghost} w-full`} disabled={state.busy} onClick={() => act(google)}>
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.7 12.3c0-.7-.1-1.4-.2-2.1H12v4.5h6.6a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.6-5.2 3.6-9.1Z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.1-4 1.1-3.1 0-5.8-2.1-6.7-4.9h-4v3.1C3.3 21.3 7.3 24 12 24Z" />
          <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8L20 3.2C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9Z" />
        </svg>
        Continuer avec Google
      </button>
      <div className="flex items-center gap-3 text-xs uppercase text-neutral-500 before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200">ou par e-mail</div>
    </>
  );
}

// Deuxième étape : le code reçu par e-mail (le lien du même e-mail fonctionne aussi).
function CodeStep({ email, type, to, onBack }) {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [state, act] = useAction();
  const [wait, setWait] = useState(60);
  useEffect(() => {
    if (!wait) return undefined;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const verify = (e) => {
    e.preventDefault();
    act(async () => {
      const { error } = await supabase.auth.verifyOtp({ email, token: code, type });
      if (error) throw error;
      navigate(to);
    });
  };
  const resend = () => act(async () => {
    if (type === "signup") {
      const { error } = await supabase.auth.resend({ type: "signup", email });
      if (error) throw error;
    } else await sendCode(email);
    setWait(60);
    return "Nouvel e-mail envoyé.";
  });

  return (
    <Shell icon={ShieldCheck} title="Vérification" intro={`Un e-mail a été envoyé à ${email}. Saisissez le code reçu, ou cliquez sur le lien.`}>
      <form onSubmit={verify} className="space-y-4">
        <Field label="Code de vérification" icon={KeyRound}>
          <input className={`${input} text-center text-xl tracking-[0.4em] font-bold`} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" autoComplete="one-time-code" required minLength={6} autoFocus placeholder="••••••" />
        </Field>
        <Status state={state} />
        <Submit state={state}>Vérifier</Submit>
      </form>
      <div className="flex justify-between text-sm">
        <button type="button" className={link} onClick={onBack}>Retour</button>
        <button type="button" className={`${link} disabled:text-neutral-500 disabled:no-underline`} disabled={wait > 0 || state.busy} onClick={resend}>{wait ? `Renvoyer (${wait} s)` : "Renvoyer le code"}</button>
      </div>
    </Shell>
  );
}

export function Login() {
  const navigate = useNavigate();
  const to = useLocation().state?.from || "/profil";
  const [form, bind] = useForm({ email: "", password: "" });
  const [state, act] = useAction();
  const [step, setStep] = useState(null); // "email" | "signup"
  const [required, setRequired] = useState(false);
  useEffect(() => {
    twoStepRequired().then(setRequired);
  }, []);

  if (step) return <CodeStep email={form.email} type={step} to={to} onBack={() => setStep(null)} />;

  const submit = (e) => {
    e.preventDefault();
    act(async () => {
      try {
        if (await twoStepRequired()) {
          await checkPassword(form.email, form.password);
          await sendCode(form.email);
          setStep("email");
          return;
        }
        const { error } = await supabase.auth.signInWithPassword(form);
        if (error) throw error;
        navigate(to);
      } catch (error) {
        if (error.message !== "Email not confirmed") throw error;
        await supabase.auth.resend({ type: "signup", email: form.email });
        setStep("signup");
      }
    });
  };
  const withoutPassword = () => act(async () => {
    if (!form.email) throw new Error("Saisissez d'abord votre adresse e-mail.");
    await sendCode(form.email);
    setStep("email");
  });

  return (
    <Shell
      icon={LogIn}
      title="Se connecter"
      intro={required ? "Connexion protégée : mot de passe puis code envoyé par e-mail." : undefined}
      footer={<p>Pas encore de compte ? <Link className={link} to="/register">S'inscrire</Link></p>}
    >
      <GoogleButton state={state} act={act} />
      <form onSubmit={submit} className="space-y-3">
        <Field label="E-mail" icon={Mail}><input {...bind("email")} type="email" required autoComplete="email" placeholder="vous@exemple.com" /></Field>
        <Password {...bind("password")} required autoComplete="current-password" />
        <p className="text-right text-xs"><Link className={link} to="/mot-de-passe">Mot de passe oublié ?</Link></p>
        <Status state={state} />
        <Submit state={state}>Se connecter</Submit>
        {!required && <button type="button" className={`${ghost} w-full`} disabled={state.busy} onClick={withoutPassword}><KeyRound size={16} /> Recevoir un code par e-mail</button>}
      </form>
    </Shell>
  );
}

export function Register() {
  const navigate = useNavigate();
  const [form, bind] = useForm({ name: "", email: "", phone: "", city: "", country: "RD Congo", password: "", confirm: "", id_nat: "", rccm: "", tax_number: "", province: "", postal_code: "" });
  const [type, setType] = useState("user");
  const setOrg = (key, value) => bind(key).onChange({ target: { value } });
  const [state, act] = useAction();
  const [step, setStep] = useState(false);

  const next = type === "organisation" ? "/organisation" : "/profil";
  if (step) return <CodeStep email={form.email} type="signup" to={next} onBack={() => setStep(false)} />;

  const submit = (e) => {
    e.preventDefault();
    act(async () => {
      const { email, password, confirm, name, phone, city, country, id_nat, rccm, tax_number, province, postal_code } = form;
      if (password !== confirm) throw new Error("Les deux mots de passe sont différents.");
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { data: { display_name: name, phone, city, country, account_type: type, ...(type === "organisation" && { id_nat, rccm, tax_number, province, postal_code }) }, emailRedirectTo: back(next) },
      });
      if (error) throw error;
      // Supabase ne signale pas un compte existant : il renvoie un utilisateur sans identité.
      if (data.user && !data.user.identities?.length) throw new Error("User already registered");
      if (data.session) navigate(next);
      else setStep(true);
    });
  };

  return (
    <Shell icon={UserPlus} title="Créer un compte" intro="Rejoignez la communauté : publiez votre cause, soutenez celles des autres et suivez leur avancement." footer={<p>Déjà inscrit ? <Link className={link} to="/login">Se connecter</Link></p>}>
      <GoogleButton state={state} act={act} />
      <form onSubmit={submit} className="space-y-3">
        <div role="group" aria-label="Type de compte" className="grid grid-cols-2 gap-2">
          {[["user", "Particulier", User], ["organisation", "Organisation", Building2]].map(([key, label, icon]) => {
            const Icon = icon;
            return (
              <button key={key} type="button" aria-pressed={type === key} onClick={() => setType(key)} className={`flex items-center justify-center gap-2 rounded-xl border-2 py-2.5 text-sm font-bold ${type === key ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-neutral-200"}`}>
                <Icon size={17} /> {label}
              </button>
            );
          })}
        </div>
        <Field label={type === "user" ? "Nom complet" : "Nom de l'organisation"} icon={type === "user" ? User : Building2}><input {...bind("name")} required maxLength={80} autoComplete="name" /></Field>
        <Field label="E-mail" icon={Mail}><input {...bind("email")} type="email" required autoComplete="email" /></Field>
        <Field label="Téléphone / WhatsApp" icon={Phone}><input {...bind("phone")} type="tel" maxLength={20} placeholder="+243…" autoComplete="tel" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Pays" icon={Globe}>
            <select {...bind("country")}>{["RD Congo", "Congo-Brazzaville", "France", "Belgique", "Canada", "États-Unis", "Afrique du Sud", "Autre pays"].map((c) => <option key={c}>{c}</option>)}</select>
          </Field>
          <Field label="Ville" icon={MapPin}><input {...bind("city")} required maxLength={80} /></Field>
        </div>
        {type === "organisation" && (
          <>
            <OrgFields values={form} onChange={setOrg} />
            <p className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">Après l'inscription, envoyez vos documents. La vérification prend jusqu'à 48 heures ; votre profil reste privé en attendant.</p>
          </>
        )}
        <Password {...bind("password")} meter required minLength={8} autoComplete="new-password" />
        <Password label="Confirmer le mot de passe" {...bind("confirm")} required minLength={8} autoComplete="new-password" />
        <label className="flex gap-2 text-xs text-neutral-600"><input type="checkbox" required className="accent-emerald-600" /> <span>J'accepte les <Link to="/confidentialite" className={link}>conditions et la politique de confidentialité</Link>.</span></label>
        <Status state={state} />
        <Submit state={state}>Créer mon compte</Submit>
      </form>
    </Shell>
  );
}

export function ForgotPassword() {
  const [form, bind] = useForm({ email: "" });
  const [state, act] = useAction();
  const submit = (e) => {
    e.preventDefault();
    act(async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(form.email, { redirectTo: back("/nouveau-mot-de-passe") });
      if (error) throw error;
      return "Si un compte existe, un e-mail vient d'être envoyé.";
    });
  };
  return (
    <Shell icon={Mail} title="Mot de passe oublié" footer={<Link className={link} to="/login">Retour à la connexion</Link>}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="E-mail" icon={Mail}><input {...bind("email")} type="email" required autoComplete="email" /></Field>
        <Status state={state} />
        <Submit state={state}>Recevoir le lien</Submit>
      </form>
    </Shell>
  );
}

export function NewPassword() {
  const session = useSession();
  const [form, bind] = useForm({ password: "" });
  const [state, act] = useAction();
  if (session === null) return <Page narrow title="Nouveau mot de passe"><Empty>Ce lien n'est plus valide. <Link className={link} to="/mot-de-passe">En demander un nouveau</Link></Empty></Page>;
  const submit = (e) => {
    e.preventDefault();
    act(async () => {
      const { error } = await supabase.auth.updateUser(form);
      if (error) throw error;
      return "Mot de passe modifié.";
    });
  };
  return (
    <Shell icon={KeyRound} title="Nouveau mot de passe" footer={<Link className={link} to="/profil">Aller à mon profil</Link>}>
      <form onSubmit={submit} className="space-y-3">
        <Password label="Nouveau mot de passe" {...bind("password")} meter required minLength={8} autoComplete="new-password" />
        <Status state={state} />
        <Submit state={state}>Enregistrer</Submit>
      </form>
    </Shell>
  );
}
