import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Share2, ShieldCheck, Clock } from "lucide-react";
import { toast } from "react-toastify";
import { CATEGORIES, day, getCampaign, listCampaigns, toCampaign, useQuery } from "./api";
import { button, card, CampaignTile, Empty, ghost, input, Loaded, Page, Progress } from "./ui";
import DonateModal from "./DonateModal";

export function CampaignList() {
  const query = useQuery(listCampaigns);
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [supported, setSupported] = useState(null);
  const category = params.get("categorie") || "";
  const q = search.trim().toLowerCase();

  return (
    <Page title="Causes à soutenir" intro="Chaque cause affichée ici a été examinée par l'équipe Tosunga Ye.">
      <input type="search" className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher par titre ou ville" aria-label="Rechercher une cause" />
      <div className="my-4 flex gap-2 overflow-x-auto pb-1">
        {["", ...CATEGORIES].map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setParams(c ? { categorie: c } : {})} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ${category === c ? "bg-neutral-900 text-surface" : "border border-neutral-200 bg-surface"}`}>
            {c || "Toutes"}
          </button>
        ))}
      </div>
      <Loaded query={query}>
        {(rows) => {
          const list = rows.map(toCampaign).filter((c) => (!category || c.category === category) && `${c.title} ${c.city}`.toLowerCase().includes(q));
          if (!list.length) return <Empty>{rows.length ? "Aucune cause ne correspond à votre recherche." : "Aucune cause vérifiée pour le moment."}</Empty>;
          return <div className="anim-list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CampaignTile key={c.id} campaign={c} onSupport={setSupported} />)}</div>;
        }}
      </Loaded>
      {supported && <DonateModal campaign={supported} onClose={() => setSupported(null)} />}
    </Page>
  );
}

export function CampaignDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const query = useQuery(getCampaign(id), [id]);
  const [supporting, setSupporting] = useState(false);

  const share = async (title) => {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Lien copié");
      }
    } catch {
      /* partage annulé */
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <Loaded query={query}>
        {(row) => {
          if (!row) return <Empty>Cette cause est introuvable. <Link to="/cagnottes" className="text-emerald-700 font-semibold">Voir toutes les causes</Link></Empty>;
          const c = toCampaign(row);
          return (
            <article className="anim-page space-y-5">
              {params.get("paiement") === "retour" && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Merci. Le montant sera ajouté dès que CinetPay aura confirmé le paiement.</p>}
              {c.cover_url && <img src={c.cover_url} alt="" className="w-full max-h-96 rounded-2xl object-cover" />}
              <p className={`flex items-center gap-1.5 text-sm font-semibold ${c.verified ? "text-emerald-700" : "text-amber-700"}`}>
                {c.verified ? <><ShieldCheck size={16} /> Cause vérifiée</> : <><Clock size={16} /> {c.status === "rejected" ? `Refusée${c.rejection_reason ? ` : ${c.rejection_reason}` : ""}` : "En attente de vérification"}</>}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{c.title}</h1>
              <p className="text-sm text-neutral-500">{c.beneficiary_name} · {c.city} · {c.category} · publiée le {day(c.created_at)}</p>
              <div className={`${card} p-4 space-y-3`}>
                <Progress campaign={c} />
                <div className="flex gap-2">
                  <button type="button" className={`${button} flex-1`} onClick={() => setSupporting(true)}>Soutenir la cause</button>
                  <button type="button" className={ghost} onClick={() => share(c.title)}><Share2 size={16} /> Partager</button>
                </div>
              </div>
              {c.institution_name && <p className="text-sm"><strong>Établissement :</strong> {c.institution_name}</p>}
              <p className="whitespace-pre-line leading-relaxed text-neutral-700">{c.story}</p>
              {supporting && <DonateModal campaign={c} onClose={() => setSupporting(false)} />}
            </article>
          );
        }}
      </Loaded>
    </div>
  );
}
