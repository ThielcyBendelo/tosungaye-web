import React, { useState } from "react";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  Users,
  HeartHandshake,
  TrendingUp,
  MapPin,
  ExternalLink,
} from "lucide-react";

const INITIAL_PENDING_CAMPAIGNS = [
  {
    id: "TSY-8492",
    beneficiary: "Patience Mukendi",
    phone: "+243 81 452 9011",
    city: "Kinshasa",
    category: "Santé",
    title: "Opération chirurgicale urgente pour mon père à l'Hôpital Général",
    institution: "Hôpital Général de Kinshasa",
    targetAmount: 1200,
    currency: "USD",
    submittedAt: "Il y a 2 heures",
    proofUrl: "#",
    status: "pending",
  },
  {
    id: "TSY-8491",
    beneficiary: "Jean-Bosco Kahindo",
    phone: "+243 99 781 3340",
    city: "Goma",
    category: "Urgence",
    title: "Aide d'urgence après l'effondrement de notre maison à Katindo",
    institution: "Quincaillerie Centrale Goma",
    targetAmount: 850,
    currency: "USD",
    submittedAt: "Il y a 5 heures",
    proofUrl: "#",
    status: "pending",
  },
  {
    id: "TSY-8489",
    beneficiary: "Orphelinat Sainte-Marie",
    phone: "+243 85 112 4490",
    city: "Lubumbashi",
    category: "Éducation",
    title: "Paiement du minerval annuel pour 12 enfants scolarisés",
    institution: "Complexe Scolaire Les Anges",
    targetAmount: 600,
    currency: "USD",
    submittedAt: "Hier",
    proofUrl: "#",
    status: "verified",
  },
];

export default function AdminHome() {
  const [campaigns, setCampaigns] = useState(INITIAL_PENDING_CAMPAIGNS);
  const [filter, setFilter] = useState("all");

  const handleStatusChange = async (id, newStatus) => {
    // Appel API Backend (à décommenter une fois le serveur connecté)
    // await fetch(`http://localhost:5000/api/campaigns/${id}/status`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ status: newStatus }),
    // });

    setCampaigns((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const filteredList = campaigns.filter((c) =>
    filter === "all" ? true : c.status === filter
  );

  const pendingCount = campaigns.filter((c) => c.status === "pending").length;
  const verifiedCount = campaigns.filter((c) => c.status === "verified").length;

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 bg-neutral-50 min-h-screen text-tosunga-black">
      {/* En-tête de bienvenue */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-tosunga-black text-tosunga-white p-6 sm:p-8 rounded-3xl shadow-md">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-tosunga-green uppercase tracking-wider">
            <ShieldCheck size={15} /> Administration Centrale RDC
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            Centre de Contrôle & Audit Tosunga Ye
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Validez les justificatifs des demandeurs avant publication et suivez l'impact solidaire.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-neutral-900 border border-neutral-800 px-4 py-2.5 rounded-2xl text-right">
            <p className="text-[11px] text-neutral-400">Dossiers en attente</p>
            <p className="text-xl font-extrabold text-tosunga-green">{pendingCount}</p>
          </div>
        </div>
      </div>

      {/* Cartes KPIs (Indicateurs clés) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Fonds nets collectés</span>
            <HeartHandshake size={20} className="text-tosunga-green" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-tosunga-black">14 850 $</p>
          <p className="text-xs text-tosunga-green font-semibold">+18% cette semaine</p>
        </div>

        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Cagnottes actives</span>
            <CheckCircle2 size={20} className="text-tosunga-green" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-tosunga-black">{verifiedCount}</p>
          <p className="text-xs text-neutral-500">100% auditées avec preuves</p>
        </div>

        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Donateurs actifs</span>
            <Users size={20} className="text-tosunga-black" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-tosunga-black">412</p>
          <p className="text-xs text-neutral-500">RDC (68%) • Diaspora (32%)</p>
        </div>

        <div className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-xs font-bold uppercase">Revenus Plateforme (5%)</span>
            <TrendingUp size={20} className="text-tosunga-green" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-tosunga-green">742,50 $</p>
          <p className="text-xs text-neutral-500">Commissions nettes Tosunga Ye</p>
        </div>
      </div>

      {/* File d'audit des demandes d'aide */}
      <div className="bg-tosunga-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-tosunga-black">
              Validation des demandes d'aide
            </h2>
            <p className="text-xs text-neutral-500">
              Vérifiez la facture de l'établissement avant d'activer la collecte publique.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "Tous" },
              { id: "pending", label: "À auditer" },
              { id: "verified", label: "Validés" },
              { id: "rejected", label: "Rejetés" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-tosunga-black text-tosunga-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-neutral-100">
          {filteredList.map((item) => (
            <div
              key={item.id}
              className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-neutral-50/80 transition-colors"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-neutral-100 px-2.5 py-1 rounded-md text-tosunga-black">
                    {item.id}
                  </span>
                  <span className="bg-tosunga-black text-tosunga-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-neutral-500">
                    <MapPin size={13} className="text-tosunga-green" /> {item.city}
                  </span>
                  <span className="text-xs text-neutral-400">• {item.submittedAt}</span>
                </div>

                <h3 className="font-bold text-base text-tosunga-black">{item.title}</h3>

                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-neutral-600">
                  <span>
                    Demandeur : <strong>{item.beneficiary}</strong> ({item.phone})
                  </span>
                  <span>
                    Établissement : <strong>{item.institution}</strong>
                  </span>
                  <span>
                    Objectif :{" "}
                    <strong className="text-tosunga-green">
                      {item.targetAmount} {item.currency}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Actions d'audit */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={item.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-tosunga-white hover:bg-neutral-100 text-xs font-bold text-tosunga-black flex items-center gap-1.5"
                >
                  <FileText size={15} className="text-tosunga-green" /> Justificatifs{" "}
                  <ExternalLink size={13} />
                </a>

                {item.status === "pending" ? (
                  <>
                                        <button
                      onClick={() => handleStatusChange(item.id, "verified")}
                      className="px-4 py-2.5 rounded-xl bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <CheckCircle2 size={15} /> Valider & Publier
                    </button>
                    <button
                      onClick={() => handleStatusChange(item.id, "rejected")}
                      className="px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle size={15} /> Rejeter
                    </button>
                  </>
                ) : (
                  <span
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${
                      item.status === "verified"
                        ? "bg-tosunga-greenLight text-tosunga-green"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {item.status === "verified" ? (
                      <>
                        <CheckCircle2 size={15} /> Publiée en ligne
                      </>
                    ) : (
                      <>
                        <XCircle size={15} /> Dossier rejeté
                      </>
                    )}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
