// Données de démonstration : à remplacer par Supabase (voir /database).
import { CAMPAIGNS_DATA } from "../data/campaignsData";
import { getCampaignImage } from "../utils/campaignImageLoader";

export const ME = { id: "moi", name: "Mon compte", handle: "moi", city: "Kinshasa", type: "user", isPrivate: false };

export const ACCOUNTS = [
  { id: "hgk", name: "Hôpital Solidaire (démo)", handle: "hopital.solidaire", city: "Kinshasa", type: "organisation", verified: true, isPrivate: false },
  { id: "ecole", name: "École Espoir Goma (démo)", handle: "ecole.espoir", city: "Goma", type: "organisation", verified: true, isPrivate: false },
  { id: "urgence", name: "Entraide Kenya (démo)", handle: "entraide.lshi", city: "Lubumbashi", type: "organisation", verified: true, isPrivate: false },
  { id: "grace", name: "Grâce M. (démo)", handle: "grace.m", city: "Matadi", type: "user", verified: false, isPrivate: true },
];

const OWNERS = ["hgk", "ecole", "urgence"];

export const DEMO_POSTS = [
  ...CAMPAIGNS_DATA.map((c, i) => ({
    id: `p${c.id}`,
    authorId: OWNERS[i % OWNERS.length],
    caption: c.description,
    media: { type: "image", url: c.imageUrl },
    likes: 128 - i * 31,
    reposts: 81 - i * 17,
    comments: [{ id: "c1", author: "patient.k", text: "Courage, nous sommes avec vous !" }],
    campaign: { ...c, verified: true },
  })),
  {
    id: "p-grace",
    authorId: "grace",
    caption: "Mon petit frère a besoin d'un fauteuil roulant pour retourner à l'école.",
    media: { type: "image", url: getCampaignImage("5") },
    likes: 12,
    reposts: 3,
    comments: [],
    campaign: { id: "grace-1", title: "Un fauteuil roulant pour Patrick", category: "Santé", city: "Matadi", currentAmount: 210, targetAmount: 600, currency: "USD", verified: true },
  },
];
