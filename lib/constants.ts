// lib/constants.ts
import { Activity } from '@/types';

export const ACTIVITIES: { id: Activity; label: string; icon: string }[] = [
  { id: 'Restaurant', label: 'Restaurant', icon: '🍽️' },
  { id: 'Cinéma', label: 'Cinéma', icon: '🍿' },
  { id: 'Musée', label: 'Musée', icon: '🖼️' },
  { id: 'Balade', label: 'Balade', icon: '🚶‍♂️' },
  { id: 'Pique-nique', label: 'Pique-nique', icon: '🧺' },
  { id: 'Bowling', label: 'Bowling', icon: '🎳' },
  { id: 'Escape Game', label: 'Escape Game', icon: '🔐' },
  { id: 'Regarder les étoiles', label: 'Regarder les étoiles', icon: '✨' },
  { id: 'Boire un chocolat chaud', label: 'Boire un chocolat chaud', icon: '☕' },
  { id: 'Concert', label: 'Concert', icon: '🎸' },
  { id: 'Spectacle', label: 'Spectacle', icon: '🎭' },
  { id: 'Surprise', label: 'Surprise', icon: '🎁' },
];

export const FUNNY_NO_MESSAGES = [
  "Tu es sûr ? 😄",
  "Essaie encore !",
  "Presque...",
  "Tu me fais courir !",
  "Impossible de m'attraper 🏃‍♂️",
  "Oups, raté ! 🙈",
  "Je suis trop rapide pour toi ⚡",
  "Allez, dis OUI ! ❤️"
];

export const ROMANTIC_QUOTES = [
  "« Le bonheur est la seule chose qui se double si on le partage. »",
  "« Il n'y a pas de hasard, il n'y a que des rendez-vous. »",
  "Préparation d'un moment inoubliable...",
];

// Configuration de l'animation du bouton fuyard
export const MAX_ESCAPE_TRIES = 10;