// Dossier de vérification d'une organisation.
import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Clock, FileWarning, UploadCloud } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run, uploadFile, useQuery, useSession } from "./api";
import Loader from "./Loader";
import OrgFields from "./OrgFields";
import { CODES, dateTime, deadline, DOCS } from "./orgs";
import { button, card, Empty, Field, input, Loaded, Page } from "./ui";

function Status({ org }) {
  const view = {
    incomplete: [UploadCloud, "text-neutral-600", "Envoyez vos trois documents pour lancer la vérification."],
    pending: [Clock, "text-amber-600", deadline(org) && `Réponse prévue avant le ${dateTime(deadline(org))}. Votre profil reste privé en attendant.`],
    verified: [BadgeCheck, "text-emerald-600", "Votre profil est ouvert et vous pouvez publier des causes."],
    rejected: [FileWarning, "text-red-600", org.note || "Corrigez le point signalé puis renvoyez votre dossier."],
  }[org.status];
  const [Icon, color, text] = view;
  return (
    <div role="status" className={`${card} flex items-start gap-3 p-4`}>
      <Icon className={`shrink-0 ${color}`} />
      <div className="text-sm">
        <p className="font-bold">{CODES[org.return_code]} <span className="font-mono text-xs text-neutral-500">{org.return_code}</span></p>
        <p className="text-neutral-600">{text}</p>
        {org.reference && <p className="mt-1 text-xs text-neutral-500">Référence du dossier : {org.reference}</p>}
      </div>
    </div>
  );
}

function Dossier({ uid }) {
  const query = useQuery(() => supabase.from("organisations").select("*").eq("user_id", uid).maybeSingle(), [uid]);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const docs = {};
      for (const [key] of DOCS) {
        const file = data[`doc_${key}`];
        delete data[`doc_${key}`];
        if (file.size > 10 * 1024 * 1024) throw new Error("Chaque document doit faire moins de 10 Mo.");
        docs[key] = await uploadFile("proofs", uid, file);
      }
      await run(() => supabase.rpc("org_submit", { data: { ...data, docs } }));
      toast.success("Dossier envoyé. Réponse sous 48 heures.");
      await query.reload();
    } catch (error) {
      toast.error(explain(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Loaded query={query}>
      {(org) => (
        <div className="space-y-4">
          {org && <Status org={org} />}
          {org?.status !== "verified" && (
            <form onSubmit={submit} className={`${card} space-y-3 p-4 sm:p-6`}>
              {busy && <Loader full label="Envoi des documents…" />}
              <Field label="Nom officiel de l'organisation"><input name="legal_name" className={input} required maxLength={120} defaultValue={org?.legal_name || ""} /></Field>
              <OrgFields values={org || {}} />
              <Field label="Ville"><input name="city" className={input} required maxLength={80} defaultValue={org?.city || ""} /></Field>
              <Field label="Adresse"><input name="address" className={input} required maxLength={200} defaultValue={org?.address || ""} /></Field>
              {DOCS.map(([key, label]) => (
                <Field key={key} label={label} hint="PDF ou photo, 10 Mo">
                  <input type="file" name={`doc_${key}`} accept="application/pdf,image/jpeg,image/png,image/webp" required className={input} />
                </Field>
              ))}
              <p className="text-xs text-neutral-500">Vos documents sont privés : seuls vous et l'équipe de vérification pouvez les consulter.</p>
              <button type="submit" disabled={busy} className={`${button} w-full`}>{org?.status === "pending" ? "Remplacer mon dossier" : "Envoyer pour vérification"}</button>
            </form>
          )}
        </div>
      )}
    </Loaded>
  );
}

export default function Organisation() {
  const session = useSession();
  return (
    <Page narrow title="Vérification de l'organisation" intro="Notre équipe contrôle vos numéros et vos documents avant d'ouvrir votre profil.">
      {session === undefined ? <Loader />
        : session ? <Dossier key={session.user.id} uid={session.user.id} />
        : <Empty><Link to="/login" state={{ from: "/organisation" }} className="font-bold text-emerald-700">Connectez-vous</Link> pour suivre votre dossier.</Empty>}
    </Page>
  );
}
