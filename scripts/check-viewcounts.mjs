#!/usr/bin/env node
/**
 * Validate content/instagram-viewcounts.json before it is committed.
 *
 * The gallery order comes from this file (src/lib/gallery.ts), so a bad edit
 * silently mis-orders the site rather than breaking the build. Run this after a
 * refresh:
 *
 *   npm run check:views
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const countsFile = path.join(root, "content", "instagram-viewcounts.json");
const photosFile = path.join(root, "src", "data", "photos.ts");

const problems = [];
const notes = [];

const raw = fs.readFileSync(countsFile, "utf8");
let entries;
try {
  entries = JSON.parse(raw);
} catch (err) {
  console.error(`content/instagram-viewcounts.json is not valid JSON: ${err.message}`);
  process.exit(1);
}
if (!Array.isArray(entries) || entries.length === 0) {
  console.error("content/instagram-viewcounts.json must be a non-empty array.");
  process.exit(1);
}

const photoSource = fs.readFileSync(photosFile, "utf8");
const known = new Set([...photoSource.matchAll(/shortcode:\s*"([^"]+)"/g)].map((m) => m[1]));

const seen = new Set();
const unused = [];
let previous = Infinity;
let nullsSeen = false;

entries.forEach((entry, i) => {
  const at = `entry ${i + 1}`;
  if (!entry || typeof entry !== "object") return problems.push(`${at}: not an object`);
  const { shortcode, views } = entry;
  if (typeof shortcode !== "string" || !shortcode) return problems.push(`${at}: missing shortcode`);
  if (seen.has(shortcode)) problems.push(`${at}: duplicate shortcode ${shortcode}`);
  seen.add(shortcode);
  if (!known.has(shortcode)) unused.push(shortcode);

  if (views === null || views === undefined) {
    nullsSeen = true;
    return;
  }
  if (typeof views !== "number" || !Number.isFinite(views) || views < 0) {
    return problems.push(`${at}: ${shortcode} views must be a number or null, got ${JSON.stringify(views)}`);
  }
  if (nullsSeen) problems.push(`${at}: ${shortcode} has a count but sits after an entry with none (nulls must come last)`);
  if (views > previous) {
    problems.push(`${at}: ${shortcode} (${views}) is higher than the entry above it (${previous}); order must be descending`);
  }
  previous = views;
});

if (unused.length) notes.push(`${unused.length} counted post(s) are not used in the gallery (excluded photos, harmless): ${unused.join(", ")}`);
const missing = [...known].filter((sc) => !seen.has(sc));
if (missing.length) notes.push(`${missing.length} photo(s) have no count and keep manifest order at the end: ${missing.join(", ")}`);

const withCount = entries.filter((e) => typeof e?.views === "number").length;
const age = Math.floor((Date.now() - fs.statSync(countsFile).mtimeMs) / 86_400_000);

console.log(`entries: ${entries.length} (${withCount} with a count, ${entries.length - withCount} without)`);
console.log(`file age: ${age} day(s) - the gallery marks itself stale after 45`);
notes.forEach((n) => console.log(`note: ${n}`));

if (problems.length) {
  console.error("\nFAILED:");
  problems.forEach((p) => console.error(` - ${p}`));
  process.exit(1);
}
console.log("\nOK: schema, shortcodes and descending order all valid.");
