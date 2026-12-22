/**
 * Prefix a public asset path with the deployment base path.
 *
 * The preview is served from a sub-path on the shared edge, so a hand-written
 * img src that starts with a slash would resolve to the domain root and 404.
 * Next only rewrites its own _next/static URLs for basePath, not literal asset
 * paths, so every public asset goes through here.
 */
const BASE_PATH = (process.env.NEXT_BASE_PATH || "").replace(/\/+$/, "");

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return BASE_PATH ? `${BASE_PATH}${path}` : path;
}
