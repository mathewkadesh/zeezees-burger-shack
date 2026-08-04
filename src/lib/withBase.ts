// GitHub Pages project sites serve from a subpath (e.g. /repo-name/), so
// root-absolute asset paths written as string literals (not processed by
// Vite's own asset pipeline) need that subpath prefixed at runtime.
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path
  const base = import.meta.env.BASE_URL
  return base.endsWith('/') ? `${base}${path.slice(1)}` : `${base}${path}`
}
