import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Field, input } from "./ui";

const LEVELS = [["Trop court", "bg-red-500"], ["Faible", "bg-red-500"], ["Moyen", "bg-amber-500"], ["Bon", "bg-emerald-500"], ["Très bon", "bg-emerald-600"]];
const strength = (value) => (value.length < 8 ? 0 : 1 + [/[A-Z]/.test(value) && /[a-z]/.test(value), /\d/.test(value), /[^\w\s]/.test(value) || value.length >= 14].filter(Boolean).length);

export function Password({ label = "Mot de passe", meter, ...props }) {
  const [visible, setVisible] = useState(false);
  const [text, color] = LEVELS[strength(props.value || "")];
  return (
    <div>
      <Field label={label} icon={Lock} hint={meter && props.value ? text : null}>
        <input {...props} className={`${input} pr-11`} type={visible ? "text" : "password"} />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-neutral-500">
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </Field>
      {meter && (
        <div aria-hidden="true" className="mt-1.5 grid grid-cols-4 gap-1">
          {[1, 2, 3, 4].map((step) => <span key={step} className={`h-1 rounded-full transition-colors ${props.value && strength(props.value) >= step ? color : "bg-neutral-200"}`} />)}
        </div>
      )}
    </div>
  );
}
