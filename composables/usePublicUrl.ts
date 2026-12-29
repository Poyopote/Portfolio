/**
 * Préfixe les fichiers du dossier public/ avec l'adresse de base du site
 * (/Portfolio/ sur GitHub Pages). Les adresses externes ne changent pas.
 */
export function usePublicUrl() {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
  return (path: string) => (path.startsWith('/') ? base + path : path)
}
