/**
 * App-wide state shared between screens: points, custom emotion words and the toast message.
 *
 * TEMPORARY: everything here lives only in memory and resets when the app restarts.
 * In Part 2 it comes from the backend (users.points_balance, emotions with a user_id).
 */
import { createContext, useContext, useState, type ReactNode } from 'react';

import type { MoodScore } from '@/features/mood/data';

const STARTING_POINTS = 12;

export type ToastMessage = {
  /** Changes on every call, so the same text can be shown twice in a row. */
  id: number;
  text: string;
};

/** Words the user added with "+ Otra", per face. They are offered again in later check-ins. */
export type CustomWords = Partial<Record<MoodScore, string[]>>;

type AppState = {
  points: number;
  addPoints: (amount: number) => void;
  customWords: CustomWords;
  addCustomWord: (score: MoodScore, word: string) => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
  hideToast: () => void;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(STARTING_POINTS);
  const [customWords, setCustomWords] = useState<CustomWords>({});
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const value: AppState = {
    points,
    addPoints: (amount) => setPoints((current) => current + amount),
    customWords,
    addCustomWord: (score, word) =>
      setCustomWords((current) => ({ ...current, [score]: [...(current[score] ?? []), word] })),
    toast,
    showToast: (text) => setToast({ id: Date.now(), text }),
    hideToast: () => setToast(null),
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const state = useContext(AppStateContext);
  if (!state) {
    throw new Error('useAppState must be used inside <AppStateProvider>');
  }
  return state;
}
