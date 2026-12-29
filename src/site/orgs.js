// Organisations : provinces de la RDC et codes de retour de la vérification.
export const PROVINCES = ["Bas-Uele", "Équateur", "Haut-Katanga", "Haut-Lomami", "Haut-Uele", "Ituri", "Kasaï", "Kasaï-Central", "Kasaï-Oriental", "Kinshasa", "Kongo-Central", "Kwango", "Kwilu", "Lomami", "Lualaba", "Mai-Ndombe", "Maniema", "Mongala", "Nord-Kivu", "Nord-Ubangi", "Sankuru", "Sud-Kivu", "Sud-Ubangi", "Tanganyika", "Tshopo", "Tshuapa"];

export const CODES = {
  "ORG-01": "Documents à envoyer",
  "ORG-10": "Vérification en cours",
  "ORG-00": "Organisation validée",
  "ORG-21": "N° RCCM non confirmé",
  "ORG-22": "N° ID-NAT non confirmé",
  "ORG-23": "N° impôt non confirmé",
  "ORG-30": "Documents illisibles ou manquants",
  "ORG-40": "Informations incohérentes",
};

export const ORG_FIELDS = [
  ["id_nat", "N° ID-NAT", 40],
  ["rccm", "N° RCCM", 40],
  ["tax_number", "N° impôt", 40],
];
export const DOCS = [["rccm", "Extrait RCCM"], ["idnat", "Attestation ID-NAT"], ["impot", "Attestation du N° impôt"]];

// Délai annoncé : 48 heures après l'envoi des documents.
export const deadline = (org) => (org.submitted_at ? new Date(Date.parse(org.submitted_at) + 48 * 3600000) : null);
export const dateTime = (date) => date.toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
