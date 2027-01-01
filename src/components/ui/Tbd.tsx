import type { ReactNode } from 'react';
/** Clearly marked field for company data that has not been provided yet. */
export function Tbd({ children }: { children: ReactNode }) {
  return <span className="tbd" title="Компания ещё не предоставила эти данные">{children} — будет указано</span>;
}
