import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const KEY = 'lt-storage-choice';
export const FAVORITES_KEY = 'lt-favorites';
export const CONSENT_VERSION = 1;
const VALID_MS = 180 * 24 * 60 * 60 * 1000;

type Choice = { version: number; preferences: boolean; chosenAt: number };
type ConsentContext = { choice: Choice | null; open: boolean; setOpen: (open: boolean) => void; choose: (preferences: boolean) => void };
const Ctx = createContext<ConsentContext | null>(null);

export function readChoice(): Choice | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    const age = Date.now() - raw?.chosenAt;
    if (raw?.version === CONSENT_VERSION && typeof raw.preferences === 'boolean' &&
        Number.isFinite(raw.chosenAt) && age >= 0 && age < VALID_MS) return raw;
  } catch { /* Storage is optional; safe default is no permission. */ }
  return null;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice | null>(readChoice);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      // Remove legacy demo records that contained phone numbers and names.
      localStorage.removeItem('lt-demo-inquiries');
      if (!choice) localStorage.removeItem(KEY);
      if (!choice?.preferences) localStorage.removeItem(FAVORITES_KEY);
    } catch { /* No storage available. */ }
  }, [choice]);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) setChoice(readChoice());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  // Check again while a tab is open; reject expired or future-dated choices.
  useEffect(() => {
    if (!choice) return;
    const check = () => {
      const age = Date.now() - choice.chosenAt;
      if (age < 0 || age >= VALID_MS) setChoice(null);
    };
    const timer = window.setInterval(check, 60_000);
    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', check);
    check();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [choice]);

  function choose(preferences: boolean) {
    const next = { version: CONSENT_VERSION, preferences, chosenAt: Date.now() };
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      if (!preferences) localStorage.removeItem(FAVORITES_KEY);
    } catch { /* Choice applies for the current tab even without storage. */ }
    setChoice(next);
    setOpen(false);
  }

  return <Ctx.Provider value={{ choice, open, setOpen, choose }}>{children}</Ctx.Provider>;
}

export function useConsent() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useConsent outside provider');
  return c;
}
