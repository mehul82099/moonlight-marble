#!/usr/bin/env node
/**
 * Harness2 automated verification & regression gate for Moonlight Star Marble Hub.
 * Verifies:
 *  1. Zero reference-brand or unverified third-party detail leaks across src/
 *  2. All public SVG assets exist and contain valid viewBox/width/height
 *  3. Production server routes (200), custom 404, robots.txt, sitemap.xml
 *  4. Rendered HTML SEO/accessibility invariants & anti-CLS img attributes
 *  5. Consultation API validation (422), honeypot (400), fail-closed (503), and live webhook delivery (200)
 */

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const PUBLIC_ROUTES = [
  "/",
  "/marble-temples",
  "/pooja-rooms",
  "/how-it-works",
  "/international",
  "/for-designers",
  "/custom-sanctuaries",
  "/about",
  "/faq",
  "/contact",
  "/testimonials",
  "/privacy-policy",
  "/terms-and-conditions",
];

const FORBIDDEN_PATTERNS = [
  /tilakstonearts/i,
  /Tilak Stone Arts/i,
  /9319374633/,
  /myshopify/i,
  /80055\s*22523/,
  /79493\s*36496/,
  /indiamart/i,
  /exportersindia/i,
  /Makrana/i,
];

const results = [];
let failures = 0;

function record(name, passed, detail = "") {
  results.push({ name, passed, detail });
  const icon = passed ? "PASS" : "FAIL";
  console.log(`[${icon}] ${name}${detail ? ` — ${detail}` : ""}`);
  if (!passed) failures += 1;
}

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status < 500) return true;
    } catch {
      // keep polling briefly until server binds
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

function startNextServer(port, extraEnv = {}, unsetEnvKeys = []) {
  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const env = { ...process.env, ...extraEnv, PORT: String(port) };
  for (const k of unsetEnvKeys) {
    delete env[k];
  }
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: ROOT,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  return child;
}

async function stopChild(child) {
  if (!child || child.killed) return;
  child.kill("SIGTERM");
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve();
    }, 3000);
    child.on("exit", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function checkStaticSourceInvariants() {
  const srcFiles = walkFiles(path.join(ROOT, "src"), [".ts", ".tsx", ".css"]);
  const leaks = [];
  for (const file of srcFiles) {
    const text = fs.readFileSync(file, "utf8");
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.test(text)) {
        leaks.push(`${path.relative(ROOT, file)} matched ${pat}`);
      }
    }
  }
  record(
    "Static source scan (zero reference-brand or unverified detail leaks)",
    leaks.length === 0,
    leaks.length ? leaks.join("; ") : `${srcFiles.length} src files clean`,
  );

  // Verify local SVG assets
  const mediaDir = path.join(ROOT, "public", "media");
  const svgs = fs.existsSync(mediaDir)
    ? fs.readdirSync(mediaDir).filter((f) => f.endsWith(".svg"))
    : [];
  const invalidSvgs = [];
  for (const file of svgs) {
    const content = fs.readFileSync(path.join(mediaDir, file), "utf8");
    if (!content.includes("<svg") || !content.includes("viewBox=") || !content.includes("</svg>")) {
      invalidSvgs.push(file);
    }
  }
  record(
    "Local SVG media integrity",
    svgs.length >= 10 && invalidSvgs.length === 0,
    invalidSvgs.length ? `Invalid SVGs: ${invalidSvgs.join(", ")}` : `${svgs.length} SVG assets valid`,
  );
}

async function checkUnconfiguredServer() {
  const port = 3198;
  const baseUrl = `http://127.0.0.1:${port}`;
  const child = startNextServer(
    port,
    { NEXT_PUBLIC_SITE_URL: baseUrl, SITE_URL: baseUrl },
    [
      "RESEND_API_KEY",
      "SMTP_HOST",
      "SMTP_USER",
      "SMTP_PASS",
      "ENQUIRY_WEBHOOK_URL",
      "NEXT_PUBLIC_CONFIRMED_PHONE",
      "NEXT_PUBLIC_CONFIRMED_WHATSAPP",
      "NEXT_PUBLIC_CONFIRMED_EMAIL",
      "NEXT_PUBLIC_CONFIRMED_ADDRESS",
    ],
  );

  try {
    await waitForServer(`${baseUrl}/`);
    for (const route of PUBLIC_ROUTES) {
      const res = await fetch(`${baseUrl}${route}`);
      const html = await res.text();
      const hasTitle = /<title>[^<]+<\/title>/i.test(html);
      const hasCanonical = /rel="canonical"/i.test(html);
      const hasH1 = /<h1[\s>]/i.test(html);
      const hasMain = /<main[^>]+id="main-content"/i.test(html);
      const leaked = FORBIDDEN_PATTERNS.filter((p) => p.test(html));

      // Check <img> tags explicitly carry width and height for CLS prevention
      const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
      const imgsMissingDims = imgs.filter(
        (tag) => !/\bwidth=/i.test(tag) || !/\bheight=/i.test(tag),
      );

      const ok =
        res.status === 200 &&
        hasTitle &&
        hasCanonical &&
        hasH1 &&
        hasMain &&
        leaked.length === 0 &&
        imgsMissingDims.length === 0;

      record(
        `Route ${route}`,
        ok,
        ok
          ? `HTTP 200 | H1 + canonical + ${imgs.length} sized imgs`
          : `status=${res.status}, title=${hasTitle}, canonical=${hasCanonical}, h1=${hasH1}, main=${hasMain}, leaks=${leaked.length}, unsizedImgs=${imgsMissingDims.length}`,
      );
    }

    // 404 route check
    const notFoundRes = await fetch(`${baseUrl}/non-existent-temple-page-check`);
    const notFoundHtml = await notFoundRes.text();
    record(
      "Custom 404 page",
      notFoundRes.status === 404 && notFoundHtml.includes("Sanctuary Page Not Found"),
      `HTTP ${notFoundRes.status}`,
    );

    // JSON-LD schema compliance & unconfirmed contact gating on / and /contact
    const homeHtml = await (await fetch(`${baseUrl}/`)).text();
    const contactHtml = await (await fetch(`${baseUrl}/contact`)).text();
    const templesHtml = await (await fetch(`${baseUrl}/marble-temples`)).text();
    const schemaOk =
      homeHtml.includes('"@type":"Organization"') &&
      homeHtml.includes('"@type":"WebSite"') &&
      templesHtml.includes('"@type":"BreadcrumbList"') &&
      !homeHtml.includes("AggregateRating") &&
      !homeHtml.includes("FAQPage");
    record(
      "Structured data schema compliance (no AggregateRating/FAQPage abuse)",
      schemaOk,
      schemaOk ? "Organization + WebSite + BreadcrumbList verified" : "Unexpected or missing schema",
    );

    const unconfirmedGated =
      !/href="tel:/i.test(homeHtml) &&
      !/href="tel:/i.test(contactHtml) &&
      !/wa\.me\//i.test(contactHtml);
    record(
      "Unconfirmed phone & WhatsApp links hidden until client confirmation",
      unconfirmedGated,
      unconfirmedGated ? "No tel:/wa.me leaks emitted" : "Found unexpected unconfirmed contact link",
    );

    // robots.txt check
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    const robotsText = await robotsRes.text();
    record(
      "robots.txt endpoint",
      robotsRes.status === 200 && robotsText.includes(`Sitemap: ${baseUrl}/sitemap.xml`),
      `HTTP ${robotsRes.status}`,
    );

    // sitemap.xml check
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemapXml = await sitemapRes.text();
    const missingFromSitemap = PUBLIC_ROUTES.filter(
      (r) => !sitemapXml.includes(`<loc>${baseUrl}${r}</loc>`),
    );
    record(
      "sitemap.xml endpoint",
      sitemapRes.status === 200 && missingFromSitemap.length === 0,
      missingFromSitemap.length
        ? `Missing: ${missingFromSitemap.join(", ")}`
        : `All ${PUBLIC_ROUTES.length} routes indexed at ${baseUrl}`,
    );

    // API Validation error (422)
    const badRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        region: "domestic",
        fullName: "A",
        phone: "12",
        cityOrPostal: "",
        customerRole: "homeowner",
      }),
    });
    const badJson = await badRes.json();
    record(
      "POST /api/enquiries validation (422)",
      badRes.status === 422 && badJson.code === "VALIDATION_ERROR",
      `HTTP ${badRes.status} (${badJson.code})`,
    );

    // API Honeypot check (400)
    const botRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        region: "domestic",
        fullName: "Test Bot",
        phone: "+91 9999999999",
        cityOrPostal: "Jaipur",
        customerRole: "homeowner",
        website: "https://spam.example",
      }),
    });
    const botJson = await botRes.json();
    record(
      "POST /api/enquiries honeypot rejection (400)",
      botRes.status === 400 && botJson.code === "SPAM_REJECTED",
      `HTTP ${botRes.status} (${botJson.code})`,
    );

    // API Unconfigured fail-closed check (503) — never fakes success
    const unconfRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        region: "domestic",
        fullName: "Aarav Sharma",
        phone: "+91 9876543210",
        cityOrPostal: "Mumbai",
        customerRole: "homeowner",
        preferredConfiguration: "Classic Pillared Mandir",
      }),
    });
    const unconfJson = await unconfRes.json();
    record(
      "POST /api/enquiries fail-closed when unconfigured (503)",
      unconfRes.status === 503 && unconfJson.code === "DELIVERY_UNCONFIGURED",
      `HTTP ${unconfRes.status} (${unconfJson.code})`,
    );
  } finally {
    await stopChild(child);
  }
}

async function checkConfiguredWebhookDelivery() {
  const receivedPayloads = [];
  const receivedSecrets = [];

  const webhookServer = http.createServer((req, res) => {
    if (req.method !== "POST") {
      res.writeHead(405).end();
      return;
    }
    receivedSecrets.push(req.headers["x-enquiry-secret"]);
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        receivedPayloads.push(JSON.parse(raw));
        res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400).end();
      }
    });
  });

  await new Promise((resolve) => webhookServer.listen(0, "127.0.0.1", resolve));
  const addr = webhookServer.address();
  const webhookUrl = `http://127.0.0.1:${addr.port}/hook`;
  const port = 3199;
  const baseUrl = `http://127.0.0.1:${port}`;

  const child = startNextServer(
    port,
    {
      NEXT_PUBLIC_SITE_URL: baseUrl,
      SITE_URL: baseUrl,
      ENQUIRY_WEBHOOK_URL: webhookUrl,
      ENQUIRY_WEBHOOK_SECRET: "mm-verify-secret-42",
    },
    ["RESEND_API_KEY", "SMTP_HOST", "SMTP_USER", "SMTP_PASS"],
  );

  try {
    await waitForServer(`${baseUrl}/`);
    const res = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        region: "international",
        fullName: "Meera Patel",
        email: "meera@example.com",
        phone: "+1 415 555 0199",
        cityOrPostal: "San Jose, CA 95112",
        customerRole: "designer",
        preferredConfiguration: "Custom 3D Architectural Sanctuary",
        spaceDimensions: "6 ft W x 3.5 ft D x 9 ft H",
        notes: "Looking for 3D layout before electrical rough-in.",
        pageUrl: `${baseUrl}/custom-sanctuaries`,
      }),
    });
    const json = await res.json();
    const deliveredPayload = receivedPayloads[0];

    const ok =
      res.status === 200 &&
      json.ok === true &&
      json.transport === "webhook" &&
      Boolean(json.referenceId) &&
      receivedSecrets[0] === "mm-verify-secret-42" &&
      deliveredPayload?.event === "consultation_enquiry" &&
      deliveredPayload?.enquiry?.fullName === "Meera Patel" &&
      deliveredPayload?.enquiry?.preferredConfiguration === "Custom 3D Architectural Sanctuary";

    record(
      "POST /api/enquiries live webhook delivery (200)",
      ok,
      ok
        ? `transport=${json.transport}, ref=${json.referenceId}, payload verified`
        : `status=${res.status}, payloads=${receivedPayloads.length}`,
    );
  } finally {
    await stopChild(child);
    await new Promise((resolve) => webhookServer.close(resolve));
  }
}

async function main() {
  console.log("=== Moonlight Star Marble Hub — Automated Verification Suite ===\n");
  await checkStaticSourceInvariants();
  await checkUnconfiguredServer();
  await checkConfiguredWebhookDelivery();
  console.log(`\nSummary: ${results.length - failures}/${results.length} checks passed.`);
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Verification runner crashed:", err);
  process.exit(1);
});
