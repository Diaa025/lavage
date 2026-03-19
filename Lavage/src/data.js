export const formules = [
  {
    id: 1,
    name: "Basique",
    badge: "Essentiel",
    price: "150",
    featured: false,
    desc: "Un lavage rapide et efficace pour garder votre véhicule propre au quotidien.",
    features: [
      "Lavage extérieur complet",
      "Rinçage haute pression",
      "Séchage manuel",
      "Nettoyage des jantes",
    ],
  },
  {
    id: 2,
    name: "Standard",
    badge: "⭐ Populaire",
    price: "280",
    featured: true,
    desc: "Le meilleur rapport qualité-prix pour un véhicule impeccable dedans et dehors.",
    features: [
      "Tout inclus Basique",
      "Nettoyage intérieur",
      "Aspiration complète",
      "Désodorisation",
      "Vitres intérieures",
    ],
  },
  {
    id: 3,
    name: "Premium",
    badge: "Excellence",
    price: "480",
    featured: false,
    desc: "Une prestation haut de gamme pour redonner à votre voiture son éclat d'origine.",
    features: [
      "Tout inclus Standard",
      "Polissage carrosserie",
      "Traitement céramique",
      "Cuir nourri",
      "Garantie 30 jours",
    ],
  },
];

export const phases = [
  {
    id: 1,
    num: "01",
    title: "Inspection",
    desc: "Évaluation complète de l'état de votre véhicule avant tout traitement.",
    icon: "🔍",
  },
  {
    id: 2,
    num: "02",
    title: "Pré-lavage",
    desc: "Décolmatage des salissures tenaces par rinçage haute pression.",
    icon: "💧",
  },
  {
    id: 3,
    num: "03",
    title: "Lavage",
    desc: "Application de produits professionnels adaptés à chaque surface.",
    icon: "🧼",
  },
  {
    id: 4,
    num: "04",
    title: "Finition",
    desc: "Séchage, polish et contrôle qualité pour un résultat parfait.",
    icon: "✨",
  },
];

export const temoignages = [
  {
    id: 1,
    text: "Service impeccable, ma voiture est ressortie comme neuve ! Je recommande vivement la formule Premium.",
    name: "Karim B.",
    date: "Janvier 2026",
    initiale: "K",
    stars: 5,
  },
  {
    id: 2,
    text: "Rapides, professionnels et très soigneux. Le meilleur service de lavage que j'ai testé à Casablanca.",
    name: "Sara M.",
    date: "Février 2026",
    initiale: "S",
    stars: 5,
  },
  {
    id: 3,
    text: "Excellent rapport qualité-prix, surtout pour la formule Standard. Résultat vraiment satisfaisant.",
    name: "Youssef A.",
    date: "Février 2026",
    initiale: "Y",
    stars: 5,
  },
];

export const stats = [
  { value: "500+", label: "Clients satisfaits" },
  { value: "3", label: "Formules disponibles" },
  { value: "4.9★", label: "Note moyenne" },
];

export const contact = {
  adresse: "123 Boulevard Mohammed VI, Casablanca, Maroc",
  horaires: "Lun – Sam : 8h00 – 20h00 | Dim : 9h00 – 17h00",
  telephone: "+212 6 00 00 00 00",
  email: "contact@autoclean.ma",
};
