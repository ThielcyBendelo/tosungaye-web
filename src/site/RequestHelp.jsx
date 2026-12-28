import { Building2, Coins, FileText, MapPin, Phone, Send, Tag, Target, Type, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { CATEGORIES, explain, publicUrl, run, uploadFile, useSession } from "./api";
import { button, card, Empty, Field, input, Page } from "./ui";

const EMPTY = { beneficiary_name: "", beneficiary_phone: "", city: "", category: CATEGORIES[0], title: "", story: "", institution_name: "", target_amount: "", currency: "USD" };

export default function RequestHelp() {
  const session = useSession();
  const [form, setForm] = useState(EMPTY);
  const [cover, setCover] = useState(null);
  const [proof, setProof] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  const bind = (key) => ({ className: input, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    if (proof.size > 10 * 1024 * 1024 || (cover && cover.size > 10 * 1024 * 1024)) return setError("Chaque fichier doit faire moins de 10 Mo.");
    setBusy(true);
    setError("");
    try {
      const uid = session.user.id;
      const proofPath = await uploadFile("proofs", uid, proof);
      const coverUrl = cover ? publicUrl(await uploadFile("media", uid, cover)) : null;
      const row = { ...form, target_amount: Number(form.target_amount), owner_id: uid, proof_document_url: proofPath, cover_url: coverUrl };
      const saved = await run(() => supabase.from("campaigns").insert(row).select("id").single());
      setCreated(saved.id);
    } catch (err) {
      setError(explain(err));
    }
    setBusy(false);
  };

  const title = "Demander de l'aide";
  if (session === undefined) return <Page narrow title={title}><p className="text-sm text-neutral-500">Chargement…</p></Page>;
  if (!session) {
    return (
      <Page narrow title={title} intro="Un compte est nécessaire pour suivre votre dossier.">
        <div className="flex gap-2">
          <Link to="/login" state={{ from: "/demander-aide" }} className={button}>Se connecter</Link>
          <Link to="/register" className="px-4 py-2.5 text-sm font-semibold">Créer un compte</Link>
        </div>
      </Page>
    );
  }
  if (created) {
    return (
      <Page narrow title="Dossier envoyé">
        <Empty>Votre cause sera visible après vérification par l'équipe. <Link to={`/cagnottes/${created}`} className="font-semibold text-emerald-700">Voir mon dossier</Link></Empty>
      </Page>
    );
  }

  return (
    <Page narrow title={title} intro="Décrivez la situation avec précision. Le justificatif et le téléphone ne sont visibles que par l'équipe de vérification.">
      <form onSubmit={submit} className={`${card} p-4 sm:p-6 space-y-4`}>
        <Field label="Nom du bénéficiaire" icon={User}><input {...bind("beneficiary_name")} required maxLength={120} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Téléphone" icon={Phone}><input {...bind("beneficiary_phone")} type="tel" required maxLength={20} placeholder="+243…" /></Field>
          <Field label="Ville" icon={MapPin}><input {...bind("city")} required maxLength={80} /></Field>
        </div>
        <Field label="Catégorie" icon={Tag}><select {...bind("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Titre de la cause" icon={Type}><input {...bind("title")} required minLength={10} maxLength={150} /></Field>
        <Field label="Histoire et utilisation des fonds" icon={FileText}><textarea {...bind("story")} required minLength={50} rows={6} /></Field>
        <div className="grid grid-cols-[1fr_auto] gap-3">
          <Field label="Montant recherché" icon={Target}><input {...bind("target_amount")} type="number" min="1" required /></Field>
          <Field label="Devise" icon={Coins}><select {...bind("currency")}><option>USD</option><option>CDF</option></select></Field>
        </div>
        <Field label="Établissement concerné (hôpital, école…), facultatif" icon={Building2}><input {...bind("institution_name")} maxLength={150} /></Field>
        <Field label="Justificatif (image ou PDF, 10 Mo max.)"><input type="file" required accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => setProof(e.target.files[0])} className="text-sm" /></Field>
        <Field label="Photo de couverture, facultative"><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setCover(e.target.files[0] || null)} className="text-sm" /></Field>
        <label className="flex gap-2 text-xs text-neutral-600"><input type="checkbox" required /> Je certifie que ces informations sont exactes et que j'ai l'accord du bénéficiaire.</label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" className={`${button} w-full`} disabled={busy}><Send size={16} /> {busy ? "Envoi…" : "Envoyer mon dossier"}</button>
      </form>
    </Page>
  );
}
