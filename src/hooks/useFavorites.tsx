import { useConsent, FAVORITES_KEY as KEY } from './useConsent';
import { varieties } from '../data/varieties';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

interface FavCtx {
  ids: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}
const Ctx = createContext<FavCtx | null>(null);


function load(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? [...new Set(v.filter((s): s is string => typeof s === 'string' && varieties.some((item) => item.slug === s)))] : []; } catch { return []; }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { choice, setOpen: askStorage } = useConsent();
  const [ids, setIds] = useState<string[]>(() => choice?.preferences ? load() : []);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { if (choice?.preferences) localStorage.setItem(KEY, JSON.stringify(ids)); else localStorage.removeItem(KEY); } catch { /* private mode */ } }, [ids, choice]);
  const toggle = useCallback((s: string) => { if (!choice) askStorage(true); setIds((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])); }, [choice, askStorage]);
  const remove = useCallback((s: string) => setIds((p) => p.filter((x) => x !== s)), []);
  const clear = useCallback(() => setIds([]), []);
  const value = useMemo(() => ({ ids, has: (s: string) => ids.includes(s), toggle, remove, clear, open, setOpen }), [ids, toggle, remove, clear, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFavorites() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useFavorites outside provider');
  return c;
}
