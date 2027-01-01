/** Prefixes a public-folder path with the deploy base (e.g. "/lugtulpan/" on GitHub Pages). */
export const asset = (p: string) => (/^(https?:|data:)/.test(p) ? p : import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, ''));
