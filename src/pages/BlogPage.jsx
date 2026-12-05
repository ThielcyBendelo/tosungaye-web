import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  Check,
  Search,
  ArrowUpRight,
  X,
  HeartHandshake,
  Sparkles,
  MessageCircle,
  Link2,
  Plus,
  Image as ImageIcon,
  Send,
} from "lucide-react";

import santeImg from "../assets/sante.jpeg";

const INITIAL_POSTS = [
  {
    id: 1,
    category: "Santé & Urgence",
    city: "Kinshasa",
    date: "04 Déc. 2026",
    readTime: "3 min",
    author: "Équipe Tosunga Ye",
    image: santeImg,
    title: "Opération réussie à la Clinique Ngaliema grâce à 140 donateurs",
    excerpt:
      "Grâce aux dons collectés via M-Pesa et Airtel Money en 72h, maman Thérèse a pu bénéficier de sa chirurgie cardiaque avec succès.",
    content:
      "Grâce aux dons collectés via M-Pesa, Airtel Money et la diaspora en moins de 72 heures, maman Thérèse a pu bénéficier de sa chirurgie cardiaque avec succès à Kinshasa. Tous les reçus hospitaliers ont été audités et publiés dans notre registre de transparence.",
  },
  {
    id: 2,
    category: "Éducation",
    city: "Lubumbashi",
    date: "01 Déc. 2026",
    readTime: "4 min",
    author: "Cellule Katanga",
    image: santeImg,
    title: "250 kits scolaires et minervals payés pour les élèves à Lubumbashi",
    excerpt:
      "La mobilisation citoyenne permet à des centaines d'enfants de reprendre le chemin de l'école dès ce trimestre.",
    content:
      "La mobilisation citoyenne et le soutien de nos partenaires locaux ont permis de régler directement les frais scolaires auprès de trois établissements partenaires à Lubumbashi, offrant à 250 élèves une année scolaire sereine.",
  },
  {
    id: 3,
    category: "Action Humanitaire",
    city: "Goma",
    date: "28 Nov. 2026",
    readTime: "5 min",
    author: "Coordination Nord-Kivu",
    image: santeImg,
    title: "Distribution d'eau potable et soins d'urgence sur les sites d'accueil",
    excerpt:
      "Retour sur l'intervention rapide financée par la communauté Tosunga Ye au profit des familles sinistrées.",
    content:
      "Nos équipes sur le terrain à Goma ont procédé à la distribution de kits sanitaires, de médicaments essentiels et de réserves d'eau potable aux familles les plus vulnérables, avec un suivi géolocalisé à chaque étape.",
  },
  {
    id: 4,
    category: "Entrepreneuriat",
    city: "Bukavu",
    date: "22 Nov. 2026",
    readTime: "3 min",
    author: "Pôle Autonomisation",
    image: santeImg,
    title: "Relance économique : 15 femmes commerçantes équipées localement",
    excerpt:
      "Au-delà de l'urgence, Tosunga Ye accompagne la relance durable des activités génératrices de revenus en RDC.",
    content:
      "Grâce au fonds de relance solidaire, 15 femmes entrepreneures de Bukavu ont reçu des équipements professionnels et un accompagnement de gestion pour pérenniser leurs revenus familiaux.",
  },
];

const CATEGORIES = ["Tout", "Santé & Urgence", "Éducation", "Action Humanitaire", "Entrepreneuriat"];
const CITIES_RDC = ["Kinshasa", "Lubumbashi", "Goma", "Bukavu", "Mbuji-Mayi", "Kisangani", "Matadi", "Kolwezi"];

export default function BlogPage() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [selectedCategory, setSelectedCategory] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [activePost, setActivePost] = useState(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newImagePreview, setNewImagePreview] = useState(null);
  const [newPost, setNewPost] = useState({
    title: "",
    category: "Santé & Urgence",
    city: "Kinshasa",
    author: "",
    content: "",
  });
    // Bloque le scroll de l'arrière-plan quand une modale est ouverte
  useEffect(() => {
    if (isCreateOpen || activePost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCreateOpen, activePost]);


  const filteredPosts = posts.filter((post) => {
    const matchesCat = selectedCategory === "Tout" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getPostUrl = (post) => `${window.location.origin}/blog?article=${post.id}`;

  const handleSocialShare = (platform, post, e) => {
    e.stopPropagation();
    const url = encodeURIComponent(getPostUrl(post));
    const text = encodeURIComponent(`🇨🇩 Solidarité Tosunga Ye : ${post.title}`);

    let shareLink = "";
    switch (platform) {
      case "whatsapp":
        shareLink = `https://whatsapp.com{text}%20-%20${url}`;
        break;
      case "facebook":
        shareLink = `https://facebook.com{url}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com{text}&url=${url}`;
        break;
      case "linkedin":
        shareLink = `https://linkedin.com{url}`;
        break;
      case "copy":
        navigator.clipboard.writeText(decodeURIComponent(url));
        setCopiedId(post.id);
        setTimeout(() => setCopiedId(null), 2000);
        return;
      default:
        return;
    }
    window.open(shareLink, "_blank", "noopener,noreferrer");
  };

  const handleNewImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewImagePreview(URL.createObjectURL(file));
    }
  };

  const handlePublishPost = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const today = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const createdArticle = {
      id: Date.now(),
      category: newPost.category,
      city: newPost.city,
      date: today,
      readTime: `${Math.max(1, Math.ceil(newPost.content.split(" ").length / 180))} min`,
      author: newPost.author.trim() || "Contributeur Tosunga Ye",
      image: newImagePreview || santeImg,
      title: newPost.title.trim(),
      excerpt: newPost.content.trim().slice(0, 130) + (newPost.content.length > 130 ? "..." : ""),
      content: newPost.content.trim(),
    };

    setPosts([createdArticle, ...posts]);
    setNewPost({ title: "", category: "Santé & Urgence", city: "Kinshasa", author: "", content: "" });
    setNewImagePreview(null);
    setIsCreateOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-200 sm:bg-neutral-100 pb-20 sm:pb-16">
      {/* 1. EN-TÊTE COMPACT TYPE APPLICATION MOBILE */}
      <section className="bg-tosunga-black text-tosunga-white pt-5 pb-5 sm:pt-8 sm:pb-10 px-3.5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3.5 sm:space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-tosunga-green uppercase tracking-wider">
                <Sparkles size={13} /> Journal Solidarité RDC
              </div>
              <h1 className="font-serif text-xl sm:text-4xl font-bold leading-tight">
                Actualités & Impacts
              </h1>
              <p className="text-neutral-400 text-[11px] sm:text-sm line-clamp-2">
                Suivez l'utilisation réelle des dons sur le terrain et partagez nos actions sur vos réseaux.
              </p>
            </div>

            {/* Recherche + Bouton Publier compacts sur mobile */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Ville, thème..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 sm:py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs sm:text-sm text-white placeholder-neutral-500 focus:border-tosunga-green outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="bg-tosunga-green hover:bg-tosunga-greenDark text-tosunga-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm shrink-0 cursor-pointer"
              >
                <Plus size={16} />
                <span>Publier</span>
              </button>
            </div>
          </div>

          {/* Filtres catégories compacts */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-tosunga-green text-tosunga-white"
                    : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

                {/* 2. FIL D'ACTUALITÉ : ULTRA-COMPACT & COLLÉ COMME UNE APP MOBILE */}
      <main className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-8">
        {filteredPosts.length === 0 ? (
          <div className="bg-tosunga-white p-6 text-center">
            <p className="text-neutral-600 text-xs sm:text-sm font-medium">
              Aucun article ne correspond à votre recherche.
            </p>
          </div>
        ) : (
          <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-5 divide-y divide-neutral-200 md:divide-y-0 border-y md:border-y-0 border-neutral-200 bg-tosunga-white md:bg-transparent">
            {filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setActivePost(post)}
                className="bg-tosunga-white w-full rounded-none sm:rounded-2xl md:border md:border-neutral-200/90 md:shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer group m-0"
              >
                {/* IMAGE COMPACTE EN HAUT */}
                <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-neutral-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <span className="bg-tosunga-black/85 backdrop-blur-md text-tosunga-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span className="bg-tosunga-white/95 backdrop-blur-md text-tosunga-black text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
                      <MapPin size={9} className="text-tosunga-green" />
                      {post.city}
                    </span>
                  </div>
                </div>

                {/* DÉTAILS ULTRA-COMPACTS EN BAS */}
                <div className="px-3 py-2.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
                  <div className="space-y-1">
                    {/* Date & temps de lecture */}
                    <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} className="text-tosunga-green" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Titre fin et lisible */}
                    <h2 className="font-serif text-[13.5px] sm:text-base font-bold text-tosunga-black group-hover:text-tosunga-green transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Extrait compact */}
                    <p className="text-neutral-600 text-[11px] sm:text-xs leading-snug line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* PIED DE CARTE MINIATURISÉ : RÉSEAUX SOCIAUX + LIRE */}
                  <div className="pt-2 border-t border-neutral-100 flex items-center justify-between gap-2">
                    {/* Boutons Réseaux Sociaux compacts */}
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-bold text-neutral-400 uppercase mr-0.5 flex items-center gap-0.5">
                        <Share2 size={10} className="text-tosunga-green" />
                      </span>
                      <button
                        type="button"
                        title="Publier sur WhatsApp"
                        onClick={(e) => handleSocialShare("whatsapp", post, e)}
                        className="w-6 h-6 rounded-full bg-green-50 hover:bg-green-600 text-green-600 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <MessageCircle size={11} />
                      </button>
                      <button
                        type="button"
                        title="Publier sur Facebook"
                        onClick={(e) => handleSocialShare("facebook", post, e)}
                        className="w-6 h-6 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white flex items-center justify-center text-[10px] font-extrabold transition-colors"
                      >
                        f
                      </button>
                      <button
                        type="button"
                        title="Publier sur X (Twitter)"
                        onClick={(e) => handleSocialShare("twitter", post, e)}
                        className="w-6 h-6 rounded-full bg-neutral-100 hover:bg-black text-neutral-800 hover:text-white flex items-center justify-center text-[10px] font-extrabold transition-colors"
                      >
                        𝕏
                      </button>
                      <button
                        type="button"
                        title="Publier sur LinkedIn"
                        onClick={(e) => handleSocialShare("linkedin", post, e)}
                        className="w-6 h-6 rounded-full bg-sky-50 hover:bg-sky-700 text-sky-700 hover:text-white flex items-center justify-center text-[10px] font-extrabold transition-colors"
                      >
                        in
                      </button>
                      <button
                        type="button"
                        title="Copier le lien"
                        onClick={(e) => handleSocialShare("copy", post, e)}
                        className="w-6 h-6 rounded-full bg-neutral-100 hover:bg-tosunga-green text-neutral-700 hover:text-white flex items-center justify-center transition-colors"
                      >
                        {copiedId === post.id ? <Check size={10} /> : <Link2 size={10} />}
                      </button>
                    </div>

                    {/* Auteur + Lien Lire sur une seule ligne */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden xs:inline text-[9px] text-neutral-400 truncate max-w-[85px]">
                        {post.author}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-tosunga-green group-hover:underline">
                        Lire <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>

            {/* 3. MODALE DE PUBLICATION D'UN NOUVEL ARTICLE (PORTAL PLEIN ÉCRAN MASQUANT MobileBottomNav) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isCreateOpen && (
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 260 }}
                className="fixed inset-0 z-[99999] bg-neutral-50 flex flex-col h-[100dvh] w-screen overflow-hidden"
              >
                {/* Header fixe */}
                <div className="bg-tosunga-white border-b border-neutral-200 px-4 sm:px-8 py-3.5 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCreateOpen(false)}
                      className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-tosunga-black cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                    <div>
                      <span className="text-[10px] font-bold text-tosunga-green uppercase">
                        Journal Tosunga Ye
                      </span>
                      <h2 className="font-serif text-base font-bold text-tosunga-black">
                        Publier une actualité
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Formulaire défilant */}
                <form
                  id="create-blog-form"
                  onSubmit={handlePublishPost}
                  className="flex-1 overflow-y-auto px-4 sm:px-6 py-5"
                >
                  <div className="max-w-2xl mx-auto bg-tosunga-white p-4 sm:p-7 rounded-2xl border border-neutral-200 space-y-4 shadow-sm">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1.5">
                        Photo de couverture (Optionnel)
                      </label>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-300 hover:border-tosunga-green rounded-xl p-3.5 cursor-pointer bg-neutral-50 overflow-hidden">
                        {newImagePreview ? (
                          <img
                            src={newImagePreview}
                            alt="Aperçu"
                            className="h-40 w-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex items-center gap-2 text-neutral-600 py-3">
                            <ImageIcon size={20} className="text-tosunga-green" />
                            <span className="text-xs font-bold">Choisir une photo</span>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleNewImageChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                        Titre de l'article *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Remise de matériel médical à Kinshasa"
                        value={newPost.title}
                        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-xs sm:text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                          Catégorie *
                        </label>
                        <select
                          value={newPost.category}
                          onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm outline-none"
                        >
                          {CATEGORIES.filter((c) => c !== "Tout").map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                          Ville en RDC *
                        </label>
                        <select
                          value={newPost.city}
                          onChange={(e) => setNewPost({ ...newPost, city: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm outline-none"
                        >
                          {CITIES_RDC.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                        Nom de l'auteur
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Coordination Kinshasa"
                        value={newPost.author}
                        onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                        Contenu de l'actualité *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Racontez l'action réalisée et l'impact..."
                        value={newPost.content}
                        onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-neutral-300 focus:border-tosunga-black outline-none text-xs sm:text-sm resize-none"
                      />
                    </div>
                  </div>
                </form>

                {/* Footer fixe en bas (recouvre MobileBottomNav) */}
                <div className="bg-tosunga-white border-t border-neutral-200 px-4 sm:px-8 py-3.5 shrink-0">
                  <div className="max-w-2xl mx-auto flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsCreateOpen(false)}
                      className="px-4 py-2.5 rounded-xl border border-neutral-300 text-xs font-bold text-neutral-700 cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      form="create-blog-form"
                      className="bg-tosunga-green hover:bg-tosunga-greenDark text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Send size={14} />
                      Publier maintenant
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

           {/* 4. MODALE DE LECTURE D'ARTICLE (PORTAL PLEIN ÉCRAN MASQUANT MobileBottomNav) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activePost && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 overflow-hidden"
                onClick={() => setActivePost(null)}
              >
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-tosunga-white w-screen sm:w-full sm:max-w-2xl h-[100dvh] sm:h-auto sm:max-h-[88vh] rounded-none sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl"
                >
                  {/* Image fixe en haut + bouton fermer */}
                  <div className="relative h-56 sm:h-68 w-full shrink-0 bg-neutral-900">
                    <img
                      src={activePost.image}
                      alt={activePost.title}
                      className="w-full h-full object-cover brightness-105"
                    />
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label="Fermer l'article"
                      className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-tosunga-black/85 text-white flex items-center justify-center hover:bg-tosunga-black shadow-lg transition-colors cursor-pointer"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Contenu défilant */}
                  <div className="p-4 sm:p-7 overflow-y-auto space-y-3.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-tosunga-green">
                      <span>{activePost.category}</span>
                      <span>•</span>
                      <span>{activePost.city}</span>
                      <span>•</span>
                      <span className="text-neutral-500">{activePost.date}</span>
                    </div>

                    <h2 className="font-serif text-lg sm:text-2xl font-bold text-tosunga-black leading-snug">
                      {activePost.title}
                    </h2>

                    <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed">
                      {activePost.content}
                    </p>

                    <div className="bg-neutral-50 p-3.5 rounded-2xl border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mt-3">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-tosunga-black">
                        <HeartHandshake size={16} className="text-tosunga-green shrink-0" />
                        <span>Relayer sur vos réseaux :</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => handleSocialShare("whatsapp", activePost, e)}
                          className="px-3 py-1.5 rounded-lg bg-green-600 text-white text-[11px] font-bold cursor-pointer"
                        >
                          WhatsApp
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleSocialShare("facebook", activePost, e)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Facebook
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleSocialShare("twitter", activePost, e)}
                          className="px-3 py-1.5 rounded-lg bg-black text-white text-[11px] font-bold cursor-pointer"
                        >
                          X
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Barre fixe en bas sur mobile (recouvre MobileBottomNav) */}
                  <div className="sm:hidden bg-tosunga-white border-t border-neutral-200 px-4 py-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      className="w-full py-3 rounded-xl bg-tosunga-black text-white text-xs font-bold cursor-pointer"
                    >
                      Fermer l'article
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
