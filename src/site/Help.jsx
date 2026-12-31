// Questions fréquentes et conditions d'utilisation.
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Search } from "lucide-react";
import { card, Empty, input, Page } from "./ui";

const QUESTIONS = [
  ["Comment publier une cause ?", "Créez un compte, touchez le bouton +, ajoutez jusqu'à 10 photos ou une vidéo, puis décrivez la situation et l'objectif."],
  ["Pourquoi le bouton « Soutenir la cause » est-il grisé ?", "La cause attend sa vérification. Les dons ouvrent dès que l'équipe l'a acceptée."],
  ["Comment accélérer la vérification ?", "Joignez un justificatif et un numéro de téléphone joignable. Ils ne sont visibles que par vous et l'équipe."],
  ["Quels sont les frais ?", "5 % pour la plateforme et 3,5 % pour l'opérateur de paiement, affichés avant de payer."],
  ["Comment passer d'un compte à un autre ?", "Sur votre profil, touchez votre identifiant puis « Ajouter un compte ». Sur un appareil partagé, déconnectez-vous après usage."],
  ["Comment signaler une publication ?", "Ouvrez les options de la publication et choisissez « Signaler ». L'équipe l'examine."],
  ["J'ai oublié mon mot de passe.", "Sur la page de connexion, choisissez « Mot de passe oublié ? »."],
];

export function Faq() {
  const [search, setSearch] = useState("");
  const list = QUESTIONS.filter((q) => q.join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Page narrow title="Comment pouvons-nous vous aider ?" intro="Les réponses aux questions les plus fréquentes sur les causes, les dons et votre compte.">
      <label className="relative mb-4 block">
        <Search size={17} className="absolute left-3.5 top-3 text-neutral-400" />
        <input type="search" className={`${input} pl-10`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher" aria-label="Rechercher dans l'aide" />
      </label>
      <div className="space-y-2">
        {list.map(([question, answer]) => (
          <details key={question} className={`${card} group p-4`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
              {question} <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm text-neutral-600">{answer}</p>
          </details>
        ))}
        {!list.length && <Empty>Aucune réponse trouvée.</Empty>}
      </div>
      <p className="mt-6 text-center text-sm">Une autre question ? <Link to="/contact" className="font-bold text-emerald-700">Écrivez-nous</Link>.</p>
    </Page>
  );
}

const RULES = [
  ["Sincérité", "Les causes publiées doivent être réelles. Les montants, identités et justificatifs doivent être exacts."],
  ["Contenus interdits", "Pas de contenu trompeur, violent, haineux ou portant atteinte à la vie privée. Demandez l'accord des personnes photographiées, et celui des parents pour un mineur."],
  ["Paiements", "Les dons passent uniquement par le bouton « Soutenir la cause ». N'envoyez pas d'argent à un numéro écrit dans une publication ou un message."],
  ["Modération", "L'équipe peut refuser une cause, retirer une publication ou suspendre un compte qui ne respecte pas ces règles."],
  ["Responsabilité", "La vérification réduit les risques sans les supprimer. Signalez tout doute."],
];

export const Terms = () => (
  <Page narrow title="Conditions d'utilisation" intro="Résumé des règles de la plateforme. Faites-le relire par un juriste avant l'ouverture au public.">
    <ol className="space-y-3">
      {RULES.map(([title, text], i) => (
        <li key={title} className={`${card} p-4`}>
          <h2 className="font-bold">{i + 1}. {title}</h2>
          <p className="mt-1 text-sm text-neutral-600">{text}</p>
        </li>
      ))}
    </ol>
  </Page>
);
