// Présentation de la plateforme, affichée sur l'accueil aux visiteurs non connectés.
import { Link } from "react-router-dom";
import { button, ghost } from "../site/ui";

export default function Welcome() {
  return (
    <section className="border-b border-neutral-200 bg-surface px-4 py-5 lg:px-6">
      <h1 className="text-2xl font-extrabold tracking-tight lg:text-3xl">Ensemble, aidons-le</h1>
      <p className="mt-2 max-w-2xl text-base text-neutral-700">Tosunga Ye est la plateforme d'entraide de la RD Congo : publiez une cause, faites-la vérifier et recevez des dons par Mobile Money.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to="/register" className={button}>Créer un compte</Link>
        <Link to="/comment-ca-marche" className={ghost}>Comment ça marche</Link>
      </div>
    </section>
  );
}
