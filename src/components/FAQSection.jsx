import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Search,
  ShieldCheck,
  Smartphone,
  HeartHandshake,
  HelpCircle,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const FAQ_ITEMS = [
  {
    id: 1,
    category: "Dons & Paiements",
    question: "Quels moyens de paiement sont acceptés sur Tosunga Ye ?",
    answer:
      "Vous pouvez contribuer en Francs Congolais (CDF) ou en Dollars Américains (USD) via Mobile Money local (M-Pesa, Airtel Money, Orange Money, Afrimoney) ainsi que par carte bancaire internationale (Visa, Mastercard) depuis la diaspora.",
  },
  {
    id: 2,
    category: "Transparence",
    question: "Comment être sûr que mon don arrive réellement au bénéficiaire ?",
    answer:
      "Chaque dossier est audité sous 24h avant publication (vérification de la pièce d'identité, devis médical ou facture scolaire). Pour garantir une transparence totale, les fonds récoltés sont versés directement à l'établissement concerné (hôpital, école, fournisseur) avec preuve de paiement publiée.",
  },
  {
    id: 3,
    category: "Appel à l'aide",
    question: "Comment publier une demande d'aide pour moi ou un proche en RDC ?",
    answer:
      "Cliquez sur le bouton « Publier » ou « Lancer un appel à l'aide », remplissez les 3 étapes (identité, détails du besoin, montant) et joignez vos justificatifs officiels. Une fois validée par notre équipe à Kinshasa ou en province, votre cagnotte est activée.",
  },
  {
    id: 4,
    category: "Dons & Paiements",
    question: "Y a-t-il un montant minimum pour faire un don ?",
    answer:
      "Non, chaque geste compte. Vous pouvez soutenir une cause dès 1 000 CDF ou 1 USD via Mobile Money. La solidarité repose sur la force du nombre.",
  },
  {
    id: 5,
    category: "Transparence",
    question: "La plateforme prélève-t-elle des frais sur les dons ?",
    answer:
      "100 % du don destiné à la cause est affecté au projet. Seuls les frais techniques obligatoires des opérateurs télécoms (Mobile Money) ou bancaires s'appliquent lors de la transaction, et ils sont affichés clairement avant votre validation.",
  },
  {
    id: 6,
    category: "Appel à l'aide",
    question: "Que se passe-t-il si l'objectif financier n'est pas atteint à 100 % ?",
    answer:
      "La totalité des sommes déjà collectées reste acquise au bénéficiaire et est décaissée pour couvrir une partie des soins, des frais scolaires ou de l'urgence signalée.",
  },
];

const FAQ_CATEGORIES = [
  { id: "Tout", label: "Toutes les questions", icon: HelpCircle },
  { id: "Dons & Paiements", label: "Mobile Money & Dons", icon: Smartphone },
  { id: "Transparence", label: "Confiance & Audit", icon: ShieldCheck },
  { id: "Appel à l'aide", label: "Demander de l'aide", icon: HeartHandshake },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "Tout" || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="faq"
      className="relative bg-white overflow-hidden py-10 sm:py-16 border-t border-neutral-200/80"
    >
      {/* Arrière-plan RippleGrid Blanc subtil */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundSize: "40px 40px",
          backgroundImage:
            "linear-gradient(to right, rgba(5, 150, 105, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.09) 1px, transparent 1px)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-tosunga-green uppercase tracking-wider bg-tosunga-green/10 px-3 py-1 rounded-full">
            <Sparkles size={13} /> Questions Fréquentes
          </div>
          <h2 className="hidden sm:block font-serif text-2xl sm:text-3xl font-bold text-tosunga-black leading-tight">
            Tout savoir sur Tosunga Ye
          </h2>
          <p className="hidden sm:block text-neutral-600 text-xs sm:text-sm">
            Réponses claires sur les dons Mobile Money, la vérification des dossiers et le décaissement en RDC.
          </p>
        </div>

        {/* Barre de recherche rapide */}
        <div className="relative max-w-lg mx-auto mb-5">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            placeholder="Ex: M-Pesa, justificatifs, frais, diaspora..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-2xl bg-neutral-50 border border-neutral-200 focus:bg-white focus:border-tosunga-black text-xs sm:text-sm outline-none transition-all shadow-xs"
          />
        </div>

        {/* Onglets de catégories (scroll horizontal fluide sur mobile) */}
        <div className="flex items-center sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {FAQ_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-tosunga-black text-tosunga-white shadow-sm"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200/80"
                }`}
              >
                <Icon
                  size={13}
                  className={isActive ? "text-tosunga-green" : "text-neutral-500"}
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Liste des questions (Plein écran bord à bord et collées sur mobile) */}
        <div className="-mx-4 sm:mx-0 bg-white sm:rounded-3xl border-y sm:border border-neutral-200 divide-y divide-neutral-200 shadow-xs overflow-hidden">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center text-xs sm:text-sm text-neutral-500">
              Aucune question ne correspond à votre recherche.
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`transition-colors ${
                    isOpen ? "bg-tosunga-green/[0.03]" : "bg-white hover:bg-neutral-50/70"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-start sm:items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1 pr-2">
                      <span className="inline-block text-[10px] font-bold text-tosunga-green uppercase tracking-wide">
                        {item.category}
                      </span>
                      <h3 className="font-bold text-[13px] sm:text-[15px] text-tosunga-black leading-snug">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-tosunga-green text-white rotate-180"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-neutral-600 text-xs sm:text-sm leading-relaxed border-t border-neutral-100/80">
                          <p className="pt-3">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

                {/* Liste des questions (Plein écran bord à bord et collées sur mobile) */}
        <div className="-mx-4 sm:mx-0 bg-white sm:rounded-3xl border-y sm:border border-neutral-200 divide-y divide-neutral-200 shadow-xs overflow-hidden">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center text-xs sm:text-sm text-neutral-500">
              Aucune question ne correspond à votre recherche.
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`transition-colors ${
                    isOpen ? "bg-tosunga-green/[0.03]" : "bg-white hover:bg-neutral-50/70"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-start sm:items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1 pr-2">
                      <span className="inline-block text-[10px] font-bold text-tosunga-green uppercase tracking-wide">
                        {item.category}
                      </span>
                      <h3 className="font-bold text-[13px] sm:text-[15px] text-tosunga-black leading-snug">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-tosunga-green text-white rotate-180"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-neutral-600 text-xs sm:text-sm leading-relaxed border-t border-neutral-100/80">
                          <p className="pt-3">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Encart d'assistance directe WhatsApp en bas */}
        <div className="mt-6 sm:mt-8 bg-tosunga-black text-tosunga-white rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <h4 className="font-serif text-base sm:text-lg font-bold">
              Vous avez encore une question ?
            </h4>
            <p className="text-neutral-400 text-xs">
              Notre équipe basée à Kinshasa vous répond 7j/7 sur WhatsApp.
            </p>
          </div>
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-tosunga-green hover:bg-tosunga-greenDark text-white font-bold text-xs px-4 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors shrink-0"
          >
            <MessageCircle size={16} />
            <span>Discuter sur WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
