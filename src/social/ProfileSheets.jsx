import { ThemeButton } from "../site/theme";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, LogOut, Users, X } from "lucide-react";
import { forgetAccount, savedAccounts, switchTo } from "../lib/accounts";
import { toast } from "react-toastify";
import QRCode from "qrcode";
import Sheet from "./Sheet";
import Avatar from "./Avatar";
import { isFresh, today } from "./useSocial";

export const field = "w-full border border-neutral-300 rounded-xl px-3 py-2.5";
export const primary = "w-full min-h-11 rounded-xl bg-emerald-600 text-white font-bold text-sm";
const row = "block w-full text-left py-3 border-b border-neutral-100 text-sm font-semibold";

// N'accepte que des liens web (bloque javascript:, data:, etc.).
const safeUrl = (value) => {
  const text = value.trim();
  if (!text) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
};

// Réduit la photo pour qu'elle tienne dans le stockage du navigateur.
const shrink = async (file) => {
  const image = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const side = Math.min(image.width, image.height);
  canvas.getContext("2d").drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, 256, 256);
  return canvas.toDataURL("image/jpeg", 0.85);
};

function EditProfile({ social, onClose }) {
  const { me } = social;
  const [form, setForm] = useState({
    name: me.name, handle: me.handle, city: me.city, category: me.category || "", bio: me.bio || "",
    website: me.website || "", facebook: me.facebook || "", avatar: me.avatar || "",
  });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const pick = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const avatar = await shrink(file);
      setForm((f) => ({ ...f, avatar }));
    } catch {
      toast.error("Cette image ne peut pas être lue");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const website = safeUrl(form.website);
    const facebook = safeUrl(form.facebook);
    if (website === null || facebook === null) return toast.error("Un lien n'est pas valide");
    if (!form.name.trim() || !/^[a-z0-9._]{3,30}$/i.test(form.handle)) return toast.error("Nom requis ; identifiant de 3 à 30 lettres, chiffres, . ou _");
    social.updateMe({ ...form, name: form.name.trim(), website, facebook });
    onClose();
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="flex items-center gap-3 text-sm font-semibold">
        <Avatar account={{ ...me, avatar: form.avatar }} size="w-14 h-14 text-xl" />
        Changer la photo
        <input type="file" accept="image/*" onChange={pick} className="sr-only" />
      </label>
      {[["name", "Nom affiché"], ["handle", "Identifiant"], ["category", "Catégorie (ex. Association, Artiste)"], ["city", "Ville"], ["website", "Site web"], ["facebook", "Lien Facebook"]].map(([key, label]) => (
        <input key={key} className={field} placeholder={label} aria-label={label} maxLength={200} value={form[key]} onChange={set(key)} />
      ))}
      <textarea className={field} rows={3} maxLength={150} placeholder="Biographie" aria-label="Biographie" value={form.bio} onChange={set("bio")} />
      <button type="submit" className={primary}>Enregistrer</button>
    </form>
  );
}

function ShareProfile({ url }) {
  const [qr, setQr] = useState("");
  useEffect(() => {
    QRCode.toDataURL(url, { width: 320, margin: 1 }).then(setQr, () => setQr(""));
  }, [url]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Lien copié");
    } catch {
      toast.error("Impossible de copier le lien");
    }
  };

  return (
    <div className="text-center space-y-3">
      {qr && <img src={qr} alt="QR code du profil" className="mx-auto w-56 h-56" />}
      <p className="text-xs text-neutral-500 break-all">{url}</p>
      <button type="button" onClick={copy} className={primary}>Copier le lien</button>
    </div>
  );
}

function Dashboard({ social }) {
  const mine = social.posts.filter((p) => p.authorId === social.me.id);
  const sum = (get) => mine.reduce((total, p) => total + get(p), 0);
  const raised = (currency) => sum((p) => (p.campaign.currency === currency ? p.campaign.currentAmount : 0));
  const stats = [
    ["Publications", mine.length],
    ["J'aime", sum((p) => p.likes + (social.liked[p.id] ? 1 : 0))],
    ["Commentaires", sum((p) => p.comments.length + (social.comments[p.id]?.length || 0))],
    ["Republications", sum((p) => p.reposts + (social.reposted[p.id] ? 1 : 0))],
    ["Collecté (USD)", raised("USD")],
    ["Collecté (CDF)", raised("CDF")],
  ];
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="bg-neutral-100 rounded-xl p-3">
            <p className="text-xl font-bold">{value.toLocaleString("fr-FR")}</p>
            <p className="text-xs text-neutral-500">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-neutral-500">La portée et l'évolution des abonnés seront mesurées avec la base de données.</p>
    </>
  );
}

function Settings({ social, onClose, onView, onSwitch }) {
  const archived = social.posts.filter((p) => social.hidden[p.id]);
  return (
    <>
      <label className={`${row} flex justify-between`}>
        Compte privé
        <input type="checkbox" checked={!!social.me.isPrivate} onChange={(e) => social.updateMe({ isPrivate: e.target.checked })} className="w-5 h-5 accent-emerald-600" />
      </label>
      <button type="button" className={row} onClick={() => onView("saved")}>Contenu enregistré</button>
      <button type="button" className={row} onClick={() => onView("reposts")}>Mes republications</button>
      <p className={row}>Temps passé aujourd'hui : {social.minutes[today()] || 0} min</p>
      <ThemeButton className={`${row} flex w-full items-center gap-3`} showLabel />
      <Link to={social.remote ? "/nouveau-mot-de-passe" : "/login"} onClick={onClose} className={row}>Sécurité et connexion</Link>
      <details className={row}>
        <summary>Archive : publications masquées ({archived.length})</summary>
        {archived.map((p) => (
          <p key={p.id} className="flex justify-between gap-2 py-2 font-normal">
            {p.campaign.title}
            <button type="button" className="text-emerald-700 font-bold shrink-0" onClick={() => social.toggle("hidden", p.id)}>Restaurer</button>
          </p>
        ))}
      </details>
      <button type="button" className={`${row} flex items-center gap-3`} onClick={() => onSwitch("accounts")}><Users size={18} /> Changer de compte ou en ajouter un</button>
      {social.remote && (social.signedIn
        ? <button type="button" className={`${row} flex items-center gap-3 text-red-600`} onClick={() => { social.signOut(); onClose(); }}><LogOut size={18} /> Se déconnecter</button>
        : <Link to="/login" onClick={onClose} className={`${row} flex items-center gap-3`}><LogIn size={18} /> Se connecter</Link>)}
      {[["/cagnottes", "Causes"], ["/blog", "Actualités"], ["/admin", "Administration (équipe)"], ["/demander-aide", "Demander de l'aide"], ["/transparence", "Transparence"], ["/a-propos", "À propos"], ["/contact", "Contact"]].map(([to, label]) => (
        <Link key={to} to={to} onClick={onClose} className={row}>{label}</Link>
      ))}
    </>
  );
}

function SavedAccounts({ social, onClose }) {
  const navigate = useNavigate();
  const [list, setList] = useState(savedAccounts);
  const [busy, setBusy] = useState(null);

  const use = async (id) => {
    setBusy(id);
    try {
      await switchTo(id);
      onClose();
      navigate("/profil");
    } catch (error) {
      toast.error(error.message);
      setList(savedAccounts());
      setBusy(null);
    }
  };
  const remove = (id) => {
    forgetAccount(id);
    setList(savedAccounts());
  };
  const login = () => {
    onClose();
    navigate("/login");
  };

  return (
    <>
      {list.map((a) => (
        <div key={a.id} className="flex items-center gap-2">
          <button type="button" disabled={!!busy || a.id === social.me.id} onClick={() => use(a.id)} className="flex flex-1 min-w-0 items-center gap-3 py-2 text-left">
            <Avatar account={a} />
            <span className="flex-1 min-w-0">
              <span className="block truncate text-sm font-semibold">{a.name}</span>
              <span className="block truncate text-xs text-neutral-500">{a.email}</span>
            </span>
            <span className="text-emerald-600 text-xs font-bold">{a.id === social.me.id ? "Actif" : busy === a.id ? "…" : ""}</span>
          </button>
          {a.id !== social.me.id && (
            <button type="button" onClick={() => remove(a.id)} aria-label={`Retirer ${a.name} de cet appareil`} className="p-2 text-neutral-500"><X size={16} /></button>
          )}
        </div>
      ))}
      <div className="mt-3 space-y-2 border-t border-neutral-200 pt-3">
        <button type="button" className={primary} onClick={login}>{social.signedIn ? "Ajouter un compte" : "Se connecter"}</button>
        {social.signedIn && (
          <button type="button" className={`${primary} !bg-neutral-100 !text-red-600`} onClick={() => { social.signOut(); onClose(); }}>Se déconnecter</button>
        )}
        <p className="text-[11px] text-neutral-500">Les comptes listés restent connectés sur cet appareil. Sur un téléphone partagé, déconnectez-vous après usage.</p>
      </div>
    </>
  );
}

function Accounts({ social, onClose }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("organisation");
  const submit = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 3) return toast.error("Nom trop court");
    const handle = clean.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "").slice(0, 30) || "compte";
    social.addAccount({ name: clean, handle, type, city: "Kinshasa" });
    onClose();
  };
  if (social.remote) return <SavedAccounts social={social} onClose={onClose} />;
  return (
    <>
      {social.myAccounts.map((a) => (
        <button key={a.id} type="button" onClick={() => { social.switchAccount(a.id); onClose(); }} className="flex items-center gap-3 w-full text-left py-2">
          <Avatar account={a} />
          <span className="flex-1 text-sm font-semibold">{a.handle}</span>
          {a.id === social.me.id && <span className="text-emerald-600 text-xs font-bold">Actif</span>}
        </button>
      ))}
      <form onSubmit={submit} className="mt-3 pt-3 border-t border-neutral-200 space-y-2">
        <p className="text-sm font-bold">Ajouter un compte</p>
        <input className={field} placeholder="Nom du compte" aria-label="Nom du compte" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        <select className={field} aria-label="Type de compte" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="organisation">Organisation</option>
          <option value="user">Particulier</option>
        </select>
        <button type="submit" className={primary}>Ajouter</button>
      </form>
    </>
  );
}

function Note({ social, onClose }) {
  const [text, setText] = useState(isFresh(social.notes[social.me.id]) ? social.notes[social.me.id].text : "");
  const submit = (e) => {
    e.preventDefault();
    social.patch("notes", social.me.id, text.trim() ? { text: text.trim(), at: Date.now() } : null);
    onClose();
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <input className={field} maxLength={60} placeholder="Rédigez votre note (visible 24 h)" aria-label="Note" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" className={primary}>Publier la note</button>
    </form>
  );
}

// Équivalent de Threads : de courtes nouvelles en texte.
function Updates({ social }) {
  const [text, setText] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    social.addUpdate(text.trim());
    setText("");
  };
  return (
    <>
      <form onSubmit={submit} className="space-y-2 mb-3">
        <textarea className={field} rows={2} maxLength={300} placeholder="Une nouvelle pour vos soutiens" aria-label="Nouvelle" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className={primary}>Publier</button>
      </form>
      {(social.updates[social.me.id] || []).map((u) => (
        <p key={u.at} className="py-2 border-b border-neutral-100 text-sm">
          {u.text}
          <span className="block text-[11px] text-neutral-500">{new Date(u.at).toLocaleString("fr-FR")}</span>
        </p>
      ))}
    </>
  );
}

const TITLES = { edit: "Modifier le profil", share: "Partager le profil", dashboard: "Tableau de bord", settings: "Paramètres et activité", accounts: "Changer de compte", note: "Note", updates: "Nouvelles" };

export default function ProfileSheet({ name: initial, social, url, onClose, onView }) {
  const [name, onSwitch] = useState(initial);
  const Content = { edit: EditProfile, dashboard: Dashboard, settings: Settings, accounts: Accounts, note: Note, updates: Updates }[name];
  return (
    <Sheet title={TITLES[name]} onClose={onClose}>
      {name === "share" ? <ShareProfile url={url} /> : <Content social={social} onClose={onClose} onView={onView} onSwitch={onSwitch} />}
    </Sheet>
  );
}
