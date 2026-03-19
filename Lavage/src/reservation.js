// src/data/reservation.js

export const vehicules = [
  { id: "voiture", label: "Voiture", icon: "🚗", desc: "Berline, citadine, coupé" },
  { id: "suv", label: "SUV", icon: "🚙", desc: "SUV, crossover, 4x4" },
  { id: "camionnette", label: "Camionnette", icon: "🚐", desc: "Van, utilitaire, pick-up" },
  { id: "moto", label: "Moto", icon: "🏍️", desc: "Moto, scooter" },
];

export const formules = [
  {
    id: "basique",
    nom: "Basique",
    prix: 80,
    duree: "30 min",
    features: ["Lavage extérieur", "Rinçage haute pression", "Séchage manuel"],
  },
  {
    id: "standard",
    nom: "Standard",
    prix: 280,
    duree: "1h30",
    featured: true,
    features: ["Tout inclus Basique", "Nettoyage intérieur", "Aspiration", "Désodorisation"],
  },
  {
    id: "premium",
    nom: "Premium",
    prix: 480,
    duree: "3h",
    features: ["Tout inclus Standard", "Polish carrosserie", "Céramique", "Cuir nourri"],
  },
];

export const optionsSupp = [
  { id: "desodo", label: "Désodorisation", prix: 60, icon: "💨" },
  { id: "jantes", label: "Nettoyage jantes spécial", prix: 50, icon: "⚙️" },
  { id: "moteur", label: "Nettoyage moteur", prix: 120, icon: "🔧" },
  { id: "ceramique", label: "Traitement céramique", prix: 150, icon: "✨" },
];

export const creneaux = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

// Créneaux déjà pris (simulation)
export const creneauxPris = ["09:00", "10:30", "14:00", "16:00"];
