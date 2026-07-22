// hooks/useDateStore.ts
import { create } from 'zustand';
import { DateRequestState, Activity } from '@/types';

interface DateStore extends DateRequestState {
  nextStep: () => void;
  prevStep: () => void;
  setAccepted: (value: boolean) => void;
  toggleActivity: (activity: Activity) => void;
  setDate: (date: Date | null) => void;
  setTime: (time: string) => void;
  setMotivation: (motivation: number) => void;
  setUserInfo: (firstName: string, email: string) => void;
  incrementNoTries: () => void;
  cancelRequest: () => void;
}

const initialState: DateRequestState = {
  currentStep: 0,
  accepted: null,
  activities: [],
  date: null,
  time: '20:00',
  motivation: 50,
  firstName: '',
  email: '',
  stats: {
    noButtonTries: 0,
    timeSpentSeconds: 0,
    fakeCompatibilityScore: Math.floor(Math.random() * (100 - 85 + 1) + 85), // Score entre 85 et 100
  },
  isCancelled: false,
};

export const useDateStore = create<DateStore>((set) => ({
  ...initialState,
  
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
  
  setAccepted: (value) => set({ accepted: value }),
  
  toggleActivity: (activity) => set((state) => {
    const exists = state.activities.includes(activity);
    if (exists) {
      return { activities: state.activities.filter((a) => a !== activity) };
    }
    return { activities: [...state.activities, activity] };
  }),
  
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  setMotivation: (motivation) => set({ motivation }),
  
  setUserInfo: (firstName, email) => set({ firstName, email }),
  
  incrementNoTries: () => set((state) => ({
    stats: { ...state.stats, noButtonTries: state.stats.noButtonTries + 1 }
  })),

  cancelRequest: () => set({ isCancelled: true }),
}));