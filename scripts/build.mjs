#!/usr/bin/env node
// Assembles loadable per-browser extension packages into dist/<browser>/.
// Shared source lives in src/; each browser's manifest (and any future
// browser-specific overrides) lives in browsers/<browser>/.
// Usage: node scripts/build.mjs [chrome|opera|firefox]
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const BROWSERS = ["chrome", "opera", "firefox"];
const requested = process.argv[2];
if (requested && !BROWSERS.includes(requested)) {
  console.error(`Unknown browser "${requested}". Choose one of: ${BROWSERS.join(", ")}.`);
  process.exit(1);
}
const targets = requested ? [requested] : BROWSERS;

for (const browser of targets) {
  const out = join(root, "dist", browser);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(join(root, "src"), out, { recursive: true });
  cpSync(join(root, "browsers", browser), out, { recursive: true });
  validatePackage(out, browser);
  console.log(`built dist/${browser}`);
}

function validatePackage(out, browser) {
  const manifestPath = join(out, "manifest.json");
  if (!existsSync(manifestPath)) fail(browser, "manifest.json is missing");
  const raw = readFileSync(manifestPath, "utf8");
  let manifest;
  try {
    manifest = JSON.parse(raw);
  } catch (error) {
    fail(browser, `manifest.json is not valid JSON: ${error.message}`);
  }

  // Every file the manifest references must exist in the assembled package.
  const referencedFiles = [
    manifest.background?.service_worker,
    ...(manifest.background?.scripts ?? []),
    ...(manifest.content_scripts ?? []).flatMap((entry) => entry.js ?? []),
    manifest.action?.default_popup,
    ...Object.values(manifest.icons ?? {}),
    ...Object.values(manifest.action?.default_icon ?? {})
  ].filter(Boolean);
  for (const file of referencedFiles) {
    if (!existsSync(join(out, file))) fail(browser, `manifest references missing file: ${file}`);
  }

  // Localized __MSG_…__ tokens must resolve in every shipped locale.
  const tokens = [...new Set([...raw.matchAll(/__MSG_(\w+)__/g)].map((match) => match[1]))];
  if (tokens.length > 0) {
    if (!manifest.default_locale) fail(browser, "manifest uses __MSG_ tokens but has no default_locale");
    const localesDir = join(out, "_locales");
    if (!existsSync(join(localesDir, manifest.default_locale, "messages.json"))) {
      fail(browser, `default_locale "${manifest.default_locale}" has no messages.json`);
    }
    for (const locale of readdirSync(localesDir)) {
      const messages = JSON.parse(readFileSync(join(localesDir, locale, "messages.json"), "utf8"));
      for (const token of tokens) {
        if (!messages[token]?.message) fail(browser, `locale "${locale}" is missing message "${token}"`);
      }
    }
  }
}

function fail(browser, message) {
  console.error(`[${browser}] ${message}`);
  process.exit(1);
}
