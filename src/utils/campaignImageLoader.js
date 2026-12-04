// B:\tosungaye\frontend\src\utils\campaignImageLoader.js

// Scan automatique de toutes les images dans src/assets/campaigns/
const campaignImages = import.meta.glob(
  "../assets/campaigns/*.{png,jpg,jpeg,webp,JPG,PNG}",
  { eager: true, import: "default" }
);

// Crée un dictionnaire propre : { "1": "/assets/1.jpg", "2": "/assets/2.png", ... }
const imageMap = {};

for (const path in campaignImages) {
  // Extrait le nom du fichier sans l'extension (ex: "../assets/campaigns/1.jpg" -> "1")
  const fileName = path.split("/").pop().split(".")[0];
  imageMap[fileName] = campaignImages[path];
}

/**
 * Récupère automatiquement l'image locale correspondant à l'ID de la cagnotte.
 * @param {string|number} id - L'identifiant de la cagnotte
 * @param {string} fallbackUrl - URL externe ou image par défaut si aucun fichier local n'existe
 */
export const getCampaignImage = (id, fallbackUrl = "") => {
  const stringId = String(id);

  // 1. Cherche une image nommée exactement comme l'ID (ex: "1.jpg")
  if (imageMap[stringId]) {
    return imageMap[stringId];
  }

  // 2. Cherche une image préfixée (ex: "cagnotte-1.jpg" ou "campaign-1.jpg")
  if (imageMap[`cagnotte-${stringId}`]) {
    return imageMap[`cagnotte-${stringId}`];
  }

  // 3. Sinon, utilise l'image de secours (URL externe ou default.jpg dans assets)
  return fallbackUrl || imageMap["default"] || "";
};
