/**
 * GitHub Pages project sites live under /<repo>.
 * Set NEXT_PUBLIC_BASE_PATH at build time (see next.config + Actions).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a root-relative public asset path with the deploy basePath. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}
