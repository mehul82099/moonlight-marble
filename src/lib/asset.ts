/**
 * Prefix a public asset path with the deployment base path.
 *
 * The preview is served from a sub-path on the shared edge, so a hand-written
 * img src that starts with a slash would resolve to the domain root and 404.
 * Next only rewrites its own _next/static URLs for basePath, not literal asset
 * paths, so every public asset goes through here.
 *
 * Idempotent: a path that already carries the prefix is returned unchanged, so
 * a value that passes through more than one layer cannot double up.
 */
const BASE_PATH = (process.env.NEXT_BASE_PATH || "").replace(/\/+$/, "");

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH || path.startsWith(`${BASE_PATH}/`) || path === BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}
