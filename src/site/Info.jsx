import { Eye, FileText, HandHeart, Mail, MessageSquare, Phone, ShieldCheck, Tag, User } from "lucide-react";
// Pages d'information : fonctionnement, à propos, confidentialité, transparence, contact, actualités.
import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { day, explain, money, run, useQuery } from "./api";
import Photo from "../social/Photo";
import { button, card, Empty, Field, input, Loaded, Page } from "./ui";

const ICONS = [FileText, ShieldCheck, HandHeart, Eye];

const Cards = ({ items }) => (
  <div className="anim-list grid gap-4 sm:grid-cols-2">
    {items.map(([title, text], index) => {
      const Icon = ICONS[index % ICONS.length];
      return (
      <section key={title} className={`${card} hover-lift p-5`}>
        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span>
        <h2 className="font-bold">{title}</h2>
        <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{text}</p>
      </section>
      );
    })}
  </div>
);

export const HowItWorks = () => (
  <Page title="Comment ça marche" intro="Quatre étapes simples, de votre demande d'aide au premier soutien reçu.">
    <Cards items={[
      ["1. Déposer un dossier", "Créez un compte, racontez la situation, fixez un objectif en USD ou CDF et joignez un justificatif."],
      ["2. Vérification", "L'équipe examine le dossier et le justificatif. Une cause n'est publiée qu'après acceptation."],
      ["3. Soutenir", "Chacun peut donner par M-Pesa, Orange Money, Airtel Money ou Afrimoney, et valide avec son code PIN. Les frais sont affichés avant de payer."],
      ["4. Suivre", "Le montant collecté est mis à jour après confirmation du paiement et les dons apparaissent au registre public."],
    ]} />
    <div className="mt-6 flex flex-wrap gap-2">
      <Link to="/demander-aide" className={button}>Demander de l'aide</Link>
      <Link to="/cagnottes" className="px-4 py-2.5 text-sm font-semibold">Voir les causes</Link>
    </div>
  </Page>
);

export const About = () => (
  <Page title="À propos de Tosunga Ye" intro="« Tosunga ye » signifie « aidons-le » en lingala. La plateforme met en relation les personnes et organisations de RDC qui ont besoin d'aide avec celles qui peuvent les soutenir, au pays et dans la diaspora.">
    <Cards items={[
      ["Entraide vérifiée", "Les causes sont examinées avant d'être ouvertes aux dons."],
      ["Frais clairs", "5 % pour la plateforme et 3,5 % pour l'opérateur de paiement, ajoutés au don. Le bénéficiaire reçoit le montant choisi."],
      ["Santé, éducation, urgences", "Mais aussi la relance d'activités et les projets communautaires."],
      ["Pensé pour le mobile", "Une application web légère, utilisable sur téléphone comme sur ordinateur."],
    ]} />
  </Page>
);

export const Privacy = () => (
  <Page narrow title="Politique de confidentialité" intro="Tosunga Ye est une plateforme d'entraide et de financement participatif en République démocratique du Congo. Cette page explique quelles données nous traitons et pourquoi.">
    <Cards items={[
      ["Données du compte", "Nom, adresse e-mail, mot de passe (enregistré sous forme chiffrée par notre service d'authentification), et si vous les donnez : téléphone, ville, photo, biographie et liens."],
      ["Connexion avec Google", "Si vous choisissez « Continuer avec Google », nous recevons votre nom, votre adresse e-mail et l'adresse de votre photo de profil. Ils servent uniquement à créer votre compte et à vous connecter. Nous n'accédons ni à vos e-mails, ni à vos contacts, ni à vos fichiers, et ces données ne sont ni vendues ni utilisées pour de la publicité."],
      ["Ce que vous publiez", "Publications, photos, vidéos, stories, commentaires, réactions et abonnements. Les photos et vidéos publiées sont accessibles à toute personne disposant de leur lien."],
      ["Messagerie et appels", "Les messages et fichiers envoyés sont conservés pour vous être affichés, ainsi qu'à vos correspondants. Ils ne sont pas chiffrés de bout en bout. Le son et l'image des appels ne sont pas enregistrés ; les appareils échangent leurs adresses réseau pour se connecter."],
      ["Causes et organisations", "Dossiers de demande, justificatifs et, pour les organisations, numéros d'identification et documents officiels. Ils sont lisibles par leur auteur et par l'équipe de vérification."],
      ["Dons", "Nom, numéro Mobile Money, montant et état du paiement. Les informations nécessaires au paiement sont transmises à notre prestataire Moko Afrika et à l'opérateur."],
      ["Pourquoi ces données", "Faire fonctionner votre compte, vérifier les causes et les organisations, traiter les dons, prévenir la fraude et répondre à vos demandes. Nous ne vendons pas vos données."],
      ["Prestataires techniques", "Supabase (base de données et comptes), Netlify (site), Render (serveur de paiement), Moko Afrika (paiements) et Google (connexion facultative et mise en relation des appels)."],
      ["Stockage sur votre appareil", "Le navigateur garde votre session et vos préférences (thème, classement des discussions). Nous n'utilisons pas de traceurs publicitaires."],
      ["Conservation et sécurité", "Les données sont conservées tant que votre compte existe ; les traces des dons et des vérifications peuvent être gardées plus longtemps pour la comptabilité et la lutte contre la fraude. La connexion est sécurisée et l'accès aux données est limité selon le rôle."],
      ["Vos droits", "Vous pouvez demander à consulter, corriger ou supprimer vos données et votre compte avec le formulaire de la page Contact."],
    ]} />
    <p className="mt-4 flex gap-4 text-sm font-semibold text-emerald-700">
      <Link to="/contact" className="underline">Nous contacter</Link>
      <Link to="/conditions" className="underline">Conditions d'utilisation</Link>
    </p>
  </Page>
);

export function Transparency() {
  const stats = useQuery(() => supabase.rpc("site_stats").single());
  const donations = useQuery(() => supabase.rpc("recent_donations"));
  return (
    <Page title="Transparence" intro="Suivez les causes et les dons : ces chiffres viennent directement des données de la plateforme.">
      <Loaded query={stats}>
        {(s) => (
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[["Causes vérifiées", s.verified_causes], ["Dons confirmés", s.donations], ["Collecté en USD", money(s.total_usd, "USD")], ["Collecté en CDF", money(s.total_cdf, "CDF")]].map(([label, value]) => (
              <div key={label} className={`${card} p-4`}>
                <dt className="text-xs text-neutral-500">{label}</dt>
                <dd className="mt-1 text-xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Loaded>
      <h2 className="mt-8 mb-3 text-lg font-bold">Derniers dons confirmés</h2>
      <Loaded query={donations} empty="Aucun don confirmé pour le moment.">
        {(rows) => (
          <ul className={`${card} divide-y divide-neutral-100`}>
            {rows.map((d) => (
              <li key={`${d.campaign_id}-${d.created_at}`} className="flex items-center gap-3 p-4 text-sm">
                <Link to={`/cagnottes/${d.campaign_id}`} className="flex-1 min-w-0">
                  <span className="block truncate font-semibold">{d.title}</span>
                  <span className="text-xs text-neutral-500">{day(d.created_at)}</span>
                </Link>
                <strong>{money(d.net_amount, d.currency)}</strong>
              </li>
            ))}
          </ul>
        )}
      </Loaded>
    </Page>
  );
}

const BLANK = { name: "", email: "", phone: "", subject: "", message: "" };

export function Contact() {
  const [form, setForm] = useState(BLANK);
  const [state, setState] = useState({});
  const bind = (key) => ({ className: input, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true });
    try {
      await run(() => supabase.from("contact_messages").insert(form));
      setForm(BLANK);
      setState({ sent: true });
    } catch (error) {
      setState({ error: explain(error) });
    }
  };
  return (
    <Page narrow title="Parlons-en" intro="Une question, un partenariat ou un signalement ? Écrivez à l'équipe Tosunga Ye.">
      {state.sent ? <Empty>Message envoyé. L'équipe vous répondra par e-mail.</Empty> : (
        <form onSubmit={submit} className={`${card} p-4 sm:p-6 space-y-3`}>
          <Field label="Nom" icon={User}><input {...bind("name")} required maxLength={120} autoComplete="name" /></Field>
          <Field label="E-mail" icon={Mail}><input {...bind("email")} type="email" required maxLength={255} autoComplete="email" /></Field>
          <Field label="Téléphone (facultatif)" icon={Phone}><input {...bind("phone")} type="tel" maxLength={30} autoComplete="tel" /></Field>
          <Field label="Sujet" icon={Tag}><input {...bind("subject")} required maxLength={150} /></Field>
          <Field label="Message" icon={MessageSquare}><textarea {...bind("message")} required rows={5} maxLength={2000} /></Field>
          {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
          <button type="submit" className={`${button} w-full`} disabled={state.busy}>{state.busy ? "Envoi…" : "Envoyer"}</button>
        </form>
      )}
    </Page>
  );
}

export function News() {
  const query = useQuery(() => supabase.from("blog_posts").select("id,title,category,body,image_url,created_at").order("created_at", { ascending: false }).limit(50));
  return (
    <Page title="Actualités" intro="Les nouvelles de la plateforme et des causes que vous soutenez.">
      <Loaded query={query} empty="Aucune actualité publiée pour le moment.">
        {(rows) => (
          <div className="space-y-4 max-w-2xl">
            {rows.map((p) => (
              <article key={p.id} className={`${card} overflow-hidden`}>
                {p.image_url && <Photo src={p.image_url} className="aspect-video w-full" />}
                <div className="p-5">
                  <p className="text-xs text-neutral-500">{p.category && `${p.category} · `}{day(p.created_at)}</p>
                  <h2 className="mt-1 text-lg font-bold">{p.title}</h2>
                  <p className="mt-2 text-sm text-neutral-700 whitespace-pre-line leading-relaxed">{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Loaded>
    </Page>
  );
}
