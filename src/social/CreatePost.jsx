import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Clapperboard, FileCheck2, ImagePlus, MapPin, Phone, Send, Tag, Target, Type, Upload, User, X } from "lucide-react";
import { CATEGORIES } from "../site/api";
import { button, Field, input } from "../site/ui";
import Sheet from "./Sheet";
import { compress } from "./images";

const MAX_BYTES = 50 * 1024 * 1024;
const MAX_IMAGES = 10;
const DRAFT = "ty_brouillon";
const TITLES = { menu: "Créer", post: "Nouvelle publication", reel: "Nouveau Reel" };

const checkFile = (file, videoOnly) => {
  if (!file || !(videoOnly ? /^video\// : /^(image|video)\//).test(file.type)) return videoOnly ? "Choisissez une vidéo" : "Choisissez une photo ou une vidéo";
  return file.size > MAX_BYTES ? "Fichier trop lourd (50 Mo maximum)" : null;
};

const savedDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT)) || {};
  } catch {
    return {};
  }
};

export default function CreatePost({ kind, social, onKind, onClose, onPublished }) {
  const [files, setFiles] = useState([]);
  const [proof, setProof] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(() => ({ title: "", caption: "", target: "", currency: "USD", category: CATEGORIES[0], city: social.me.city, beneficiary: "", phone: "", ...savedDraft() }));
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  const videoOnly = kind === "reel";

  // Le texte saisi est gardé en brouillon sur cet appareil.
  useEffect(() => {
    const { phone, ...draft } = form;
    localStorage.setItem(DRAFT, JSON.stringify(draft));
  }, [form]);

  const isVideo = files[0]?.type.startsWith("video/");

  // Une vidéo seule, ou jusqu'à 10 images.
  const pick = async (list) => {
    const next = [...list];
    if (!next.length) return;
    const error = next.map((f) => checkFile(f, videoOnly)).find(Boolean);
    if (error) return toast.error(error);
    const video = next.find((f) => f.type.startsWith("video/"));
    if (video) {
      if (next.length > 1 || (files.length && !isVideo)) toast.info("Une vidéo se publie seule.");
      return setFiles([video]);
    }
    const images = await Promise.all(next.map(compress));
    setFiles((current) => {
      const all = [...(current[0]?.type.startsWith("video/") ? [] : current), ...images];
      if (all.length > MAX_IMAGES) toast.info(`${MAX_IMAGES} images au maximum.`);
      return all.slice(0, MAX_IMAGES);
    });
  };
  const remove = (index) => setFiles((current) => current.filter((_, i) => i !== index));
  const cover = (index) => setFiles((current) => [current[index], ...current.filter((_, i) => i !== index)]);

  const submit = async (e) => {
    e.preventDefault();
    if (!files.length) return toast.error(checkFile(null, videoOnly));
    if (proof && proof.size > 10 * 1024 * 1024) return toast.error("Justificatif trop lourd (10 Mo maximum)");
    const id = `u${Date.now()}`;
    setBusy(true);
    const done = await social.publish({
      files, proof, id,
      authorId: social.me.id,
      caption: form.caption.trim(),
      media: { type: isVideo ? "video" : "image", url: previews[0], urls: previews },
      likes: 0, reposts: 0, comments: [],
      campaign: { id, title: form.title.trim(), category: form.category, city: form.city, beneficiary: form.beneficiary.trim(), phone: form.phone.trim(), currentAmount: 0, targetAmount: Number(form.target), currency: form.currency, verified: false },
    });
    setBusy(false);
    if (!done) return;
    localStorage.removeItem(DRAFT);
    toast.success("Publié. La cause attend sa vérification.");
    onPublished();
  };

  if (kind === "menu") {
    return (
      <Sheet title={TITLES.menu} onClose={onClose}>
        <div className="anim-list space-y-2">
          {[["post", "Publication", "Photo ou vidéo avec une cause", ImagePlus], ["reel", "Reel", "Vidéo courte", Clapperboard]].map(([key, label, hint, icon]) => {
            const Icon = icon;
            return (
              <button key={key} type="button" onClick={() => onKind(key)} className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 p-3 text-left hover:border-emerald-600">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={22} /></span>
                <span><strong className="block text-sm">{label}</strong><span className="text-xs text-neutral-500">{hint}</span></span>
              </button>
            );
          })}
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet title={TITLES[kind]} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        {files.length > 0 && (
          <div className="anim-page space-y-2">
            <div className="relative overflow-hidden rounded-2xl bg-black">
              {isVideo ? <video src={previews[0]} controls className="max-h-64 w-full" /> : <img src={previews[0]} alt="Couverture" className="max-h-64 w-full object-contain" />}
              <button type="button" onClick={() => remove(0)} aria-label="Retirer le fichier" className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white"><X size={16} /></button>
              {files.length > 1 && <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white">Couverture</span>}
            </div>
            {files.length > 1 && (
              <ul className="flex gap-2 overflow-x-auto pb-1">
                {files.slice(1).map((f, i) => (
                  <li key={previews[i + 1]} className="relative shrink-0">
                    <button type="button" onClick={() => cover(i + 1)} aria-label={`Mettre l'image ${i + 2} en couverture`}><img src={previews[i + 1]} alt="" className="h-16 w-16 rounded-xl object-cover" /></button>
                    <button type="button" onClick={() => remove(i + 1)} aria-label={`Retirer l'image ${i + 2}`} className="absolute right-0.5 top-0.5 rounded-full bg-black/70 p-0.5 text-white"><X size={12} /></button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {!isVideo && files.length < MAX_IMAGES && (
          <label
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files); }}
            className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed text-center transition-colors focus-within:border-emerald-600 ${files.length ? "p-3" : "p-7"} ${dragging ? "border-emerald-600 bg-emerald-50" : "border-neutral-300"}`}
          >
            <Upload size={files.length ? 20 : 28} className="text-emerald-600" />
            <strong className="text-sm">{videoOnly ? "Ajouter une vidéo" : files.length ? `Ajouter des images (${files.length}/${MAX_IMAGES})` : "Ajouter des photos ou une vidéo"}</strong>
            {!files.length && <span className="text-xs text-neutral-500">{videoOnly ? "Touchez ou déposez un fichier, 50 Mo maximum" : "Jusqu'à 10 images ou 1 vidéo, 50 Mo maximum par fichier"}</span>}
            <input type="file" multiple={!videoOnly} accept={videoOnly ? "video/*" : "image/*,video/*"} onChange={(e) => { pick(e.target.files); e.target.value = ""; }} className="sr-only" />
          </label>
        )}

        <Field label="Titre de la cause" icon={Type} hint={`${form.title.length}/120`}>
          <input className={input} required minLength={5} maxLength={120} value={form.title} onChange={set("title")} />
        </Field>
        <Field label="Description" hint={`${form.caption.length}/1000`}>
          <textarea className={input} rows={4} maxLength={1000} value={form.caption} onChange={set("caption")} placeholder="Racontez la situation (@compte pour identifier)" />
        </Field>
        <div className="flex gap-1">
          {["🙏", "❤️", "🏥", "📚", "🆘"].map((emoji) => (
            <button key={emoji} type="button" aria-label={`Ajouter ${emoji}`} onClick={() => setForm((f) => ({ ...f, caption: `${f.caption}${emoji}`.slice(0, 1000) }))} className="rounded-lg px-2 py-1 text-lg hover:bg-neutral-100">{emoji}</button>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <Field label="Objectif" icon={Target}><input className={input} type="number" min="1" inputMode="numeric" required value={form.target} onChange={set("target")} /></Field>
          <Field label="Devise"><select className={input} value={form.currency} onChange={set("currency")}><option>USD</option><option>CDF</option></select></Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Catégorie" icon={Tag}><select className={input} value={form.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Ville" icon={MapPin}><input className={input} required maxLength={80} value={form.city} onChange={set("city")} /></Field>
        </div>

        {social.remote && (
          <details className="rounded-2xl border border-neutral-200 p-3">
            <summary className="cursor-pointer text-sm font-bold">Informations pour la vérification</summary>
            <div className="mt-3 space-y-3">
              <p className="text-xs text-neutral-500">Visibles uniquement par vous et l'équipe. Elles accélèrent la validation.</p>
              <Field label="Bénéficiaire" icon={User}><input className={input} maxLength={120} value={form.beneficiary} onChange={set("beneficiary")} placeholder={social.me.name} /></Field>
              <Field label="Téléphone" icon={Phone}><input className={input} type="tel" maxLength={20} value={form.phone} onChange={set("phone")} /></Field>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-emerald-700 focus-within:underline">
                <FileCheck2 size={18} /> <span className="truncate">{proof ? proof.name : "Joindre un justificatif (image ou PDF)"}</span>
                <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => setProof(e.target.files[0] || null)} className="sr-only" />
              </label>
            </div>
          </details>
        )}

        <button type="submit" disabled={busy} className={`${button} w-full`}><Send size={16} /> {busy ? "Envoi…" : "Publier"}</button>
      </form>
    </Sheet>
  );
}
