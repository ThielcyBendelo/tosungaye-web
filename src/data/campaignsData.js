// B:\tosungaye\frontend\src\data\campaignsData.js
import { getCampaignImage } from "../utils/campaignImageLoader";

const RAW_CAMPAIGNS = [
  {
    id: "14",
    title: "Soutien médical d'urgence pour l'hôpital général de Kinshasa",
    category: "Santé",
    city: "Kinshasa",
    location: "Gombe, Kinshasa",
    currentAmount: 4500,
    targetAmount: 10000,
    currency: "USD",
    isVerified: true,
    description: "Acquisition de matériel de réanimation et médicaments essentiels pour les soins intensifs pédiatriques à Kinshasa."
  },
  {
    id: "26",
    title: "Fournitures scolaires et réhabilitation d'une école à Goma",
    category: "Éducation",
    city: "Goma",
    location: "Karisimbi, Goma",
    currentAmount: 3200,
    targetAmount: 5000,
    currency: "USD",
    isVerified: true,
    description: "Permettre à 350 enfants déplacés de reprendre les cours dans de bonnes conditions avec des bancs neufs et des cahiers."
  },
  {
    id: "16",
    title: "Aide alimentaire d'urgence pour les familles sinistrées",
    category: "Urgence",
    city: "Lubumbashi",
    location: "Kenya, Lubumbashi",
    currentAmount: 6800,
    targetAmount: 8000,
    currency: "USD",
    isVerified: true,
    description: "Distribution de kits alimentaires (farine de maïs, huile, haricots, sel) pour 200 familles vulnérables."
  }
];

// Associe automatiquement l'image locale du dossier assets/campaigns selon l'ID
export const CAMPAIGNS_DATA = RAW_CAMPAIGNS.map((campaign) => ({
  ...campaign,
  imageUrl: getCampaignImage(campaign.id, campaign.imageUrl),
}));

export const getCampaignById = (id) => {
  return CAMPAIGNS_DATA.find((item) => String(item.id) === String(id)) || null;
};
