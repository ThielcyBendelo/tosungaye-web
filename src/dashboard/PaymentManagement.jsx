import React, { useState } from "react";
import { Building2, CheckCircle2, Upload, Clock, ShieldCheck } from "lucide-react";

const DISBURSEMENTS = [
  {
    id: "PAY-001",
    campaign: "Intervention chirurgicale Maman Béatrice",
    institution: "Hôpital Général de Kinshasa",
    amountToPay: 980,
    currency: "USD",
    status: "ready",
    receiptUploaded: false,
  },
  {
    id: "PAY-002",
    campaign: "Frais académiques 15 orphelins",
    institution: "Complexe Scolaire Espoir Lubumbashi",
    amountToPay: 800,
    currency: "USD",
    status: "paid",
    receiptUploaded: true,
  },
];

export default function PaymentManagement() {
  const [items, setItems] = useState(DISBURSEMENTS);

  const markAsPaid = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "paid", receiptUploaded: true } : item
      )
    );
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <span className="text-xs font-bold text-tosunga-green uppercase tracking-wider">
          Exécution & Transparence
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-tosunga-black mt-1">
          Décaissements directs aux établissements
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 mt-1">
          Transférez les fonds collectés directement aux hôpitaux/écoles et publiez le bordereau de paiement.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-tosunga-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold bg-neutral-100 px-2.5 py-1 rounded">
                  {item.id}
                </span>
                {item.status === "paid" ? (
                  <span className="bg-tosunga-greenLight text-tosunga-green text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={14} /> Payé & Preuve publiée
                  </span>
                ) : (
                  <span className="bg-amber-50 text-amber-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock size={14} /> Prêt pour virement
                  </span>
                )}
              </div>

              <h3 className="font-bold text-lg text-tosunga-black">{item.campaign}</h3>
              <p className="text-xs text-neutral-600 flex items-center gap-1.5">
                <Building2 size={15} className="text-tosunga-green" />
                Bénéficiaire légal : <strong>{item.institution}</strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="text-left sm:text-right">
                <p className="text-[11px] text-neutral-400 uppercase font-bold">Montant net à verser</p>
                <p className="text-2xl font-extrabold text-tosunga-black">
                  {item.amountToPay} {item.currency}
                </p>
              </div>

              {item.status !== "paid" && (
                <button
                  onClick={() => markAsPaid(item.id)}
                  className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white text-xs font-bold px-5 py-3.5 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Upload size={16} /> Joindre reçu & Clôturer
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
