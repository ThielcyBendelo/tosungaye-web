// Profil de la personne connectée au tableau de bord.
import { useState } from "react";
import { toast } from "react-toastify";
import { Camera, MapPin, User } from "lucide-react";
import { supabase } from "../lib/supabase";
import Avatar from "../social/Avatar";
import { explain, publicUrl, run, uploadFile } from "./api";
import { button, card, Field, input } from "./ui";

export default function AdminProfile({ me, reload }) {
  const [form, setForm] = useState({ display_name: me.display_name, city: me.city || "", bio: me.bio || "" });
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState(false);
  const bind = (key) => ({ className: input, value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const avatar = photo ? { avatar_url: publicUrl(await uploadFile("media", me.id, photo)) } : {};
      await run(() => supabase.from("users").update({ ...form, ...avatar }).eq("id", me.id));
      await reload();
      setPhoto(null);
      toast.success("Profil mis à jour");
    } catch (error) {
      toast.error(explain(error));
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className={`${card} max-w-xl space-y-4 p-5`}>
      <label className="flex cursor-pointer items-center gap-4">
        <Avatar account={{ name: me.display_name, avatar: me.avatar_url }} size="w-20 h-20 text-2xl" />
        <span className="text-sm">
          <span className="flex items-center gap-2 font-bold text-emerald-700"><Camera size={16} /> Changer la photo</span>
          <span className="block text-xs text-neutral-500">{photo ? photo.name : `@${me.handle}`}</span>
        </span>
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => setPhoto(e.target.files[0] || null)} />
      </label>
      <Field label="Nom affiché" icon={User}><input {...bind("display_name")} required maxLength={80} /></Field>
      <Field label="Ville" icon={MapPin}><input {...bind("city")} maxLength={80} /></Field>
      <Field label="Biographie"><textarea {...bind("bio")} rows={3} maxLength={300} /></Field>
      <button type="submit" disabled={busy} className={button}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
    </form>
  );
}
