// types/index.ts

export type Activity = 
  | 'Restaurant' | 'Cinéma' | 'Musée' | 'Balade' | 'Pique-nique' 
  | 'Bowling' | 'Escape Game' | 'Regarder les étoiles' | 'Boire un chocolat chaud' 
  | 'Concert' | 'Spectacle' | 'Surprise';

export interface DateStats {
  noButtonTries: number;
  timeSpentSeconds: number;
  fakeCompatibilityScore: number;
}

export interface DateRequestState {
  currentStep: number;
  accepted: boolean | null;
  activities: Activity[];
  date: Date | null;
  time: string;
  motivation: number; // Slider de 0 à 100
  firstName: string;
  email: string;
  stats: DateStats;
  isCancelled: boolean;
}