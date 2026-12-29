// Champs d'identification d'une organisation, communs à l'inscription, au dossier et au tableau de bord.
import { ORG_FIELDS, PROVINCES } from "./orgs";
import { Field, input } from "./ui";

export default function OrgFields({ values = {}, onChange, required = true }) {
  const bind = (name) => ({ name, className: input, required, ...(onChange ? { value: values[name] || "", onChange: (e) => onChange(name, e.target.value) } : { defaultValue: values[name] || "" }) });
  return (
    <>
      {ORG_FIELDS.map(([name, label, max]) => <Field key={name} label={label}><input {...bind(name)} maxLength={max} autoCapitalize="characters" /></Field>)}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Région / province">
          <select {...bind("province")}>
            <option value="">Choisir…</option>
            {PROVINCES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Code postal" hint="si connu"><input {...bind("postal_code")} required={false} maxLength={12} /></Field>
      </div>
    </>
  );
}
