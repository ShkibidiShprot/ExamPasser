// Localization coverage tests: key parity, rendered-DOM language scans,
// and manifest <-> _locales consistency for every browser manifest.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = fileURLToPath(new URL("..", import.meta.url));
const html = readFileSync(join(root, "src/popup.html"), "utf8");
const popupSource = readFileSync(join(root, "src/popup.js"), "utf8");
let failures = 0;
const check = (name, cond, extra = "") => { if (cond) console.log(`PASS: ${name}`); else { failures++; console.log(`FAIL: ${name} ${extra}`); } };
const tick = () => new Promise((r) => setTimeout(r, 40));

const dom = new JSDOM(html, { runScripts: "outside-only", url: "chrome-extension://test/popup.html", pretendToBeVisual: true });
const { window } = dom;
window.chrome = {
  storage: { local: { get: async (d) => ({ ...d }), set: async () => {} }, onChanged: { addListener: () => {} } },
  runtime: { sendMessage: async () => ({ ok: true }) },
  tabs: { create: async () => ({}) },
  commands: { getAll: async () => [{ name: "analyze-screen", shortcut: "Alt+Q" }] }
};
window.eval(popupSource + "\n;globalThis.__T = TRANSLATIONS;");
await tick();
const T = window.__T;
const doc = window.document;
const langs = ["uk", "ru", "en"];

const allKeys = new Set(langs.flatMap((l) => Object.keys(T[l])));
check("translation key parity uk/ru/en", langs.every((l) => [...allKeys].every((k) => T[l][k])), "");

let unresolved = [];
for (const attr of ["data-i18n", "data-i18n-placeholder", "data-i18n-aria-label"])
  for (const el of doc.querySelectorAll(`[${attr}]`))
    for (const l of langs) if (!T[l][el.getAttribute(attr)]) unresolved.push(`${attr}=${el.getAttribute(attr)} (${l})`);
check("all HTML i18n keys resolve in all languages", unresolved.length === 0, unresolved.join("; "));

check("ru.shortcutApplied is proper Russian", T.ru.shortcutApplied === "Горячая клавиша установлена", T.ru.shortcutApplied);

const cyrillic = /[А-Яа-яЁёІіЇїЄєҐґ]/;
const ukrainianOnly = /[ІіЇїЄєҐґ]/;
function scanDom(regex) {
  const hits = [];
  for (const el of doc.querySelectorAll("body *")) {
    if (["SCRIPT", "STYLE", "OPTION"].includes(el.tagName)) continue;
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("");
    if (regex.test(text)) hits.push(`text <${el.tagName.toLowerCase()}#${el.id}>: ${text.trim().slice(0, 50)}`);
    for (const attr of ["aria-label", "title", "placeholder"]) {
      const v = el.getAttribute(attr);
      if (v && regex.test(v)) hits.push(`${attr} <${el.tagName.toLowerCase()}#${el.id}>: ${v.slice(0, 50)}`);
    }
  }
  return hits;
}
for (const lang of langs) {
  const select = doc.getElementById("language");
  select.value = lang;
  select.dispatchEvent(new window.Event("change", { bubbles: true }));
  await tick();
  if (lang === "en") {
    const hits = scanDom(cyrillic);
    check("EN render: zero Cyrillic in text/aria/title/placeholder", hits.length === 0, hits.join(" | "));
  }
  if (lang === "ru") {
    const hits = scanDom(ukrainianOnly);
    check("RU render: zero Ukrainian-only letters", hits.length === 0, hits.join(" | "));
  }
  check(`${lang}: language selector aria-label localized`, select.getAttribute("aria-label") === T[lang].languageLabel, select.getAttribute("aria-label"));
  check(`${lang}: easter egg aria-label localized`, doc.getElementById("easter-letter").getAttribute("aria-label") === T[lang].easterEggLabel);
  check(`${lang}: mode switch aria-label localized`, doc.getElementById("mode-switch").getAttribute("aria-label") === T[lang].workMode);
  check(`${lang}: position switch aria-label localized`, doc.getElementById("answer-position-switch").getAttribute("aria-label") === T[lang].answerPosition);
}

check("initial html lang is uk", html.includes('<html lang="uk">'));

// Manifest + locales consistency
const localeNames = ["en", "uk", "ru"];
const locales = Object.fromEntries(localeNames.map((l) => [l, JSON.parse(readFileSync(join(root, `src/_locales/${l}/messages.json`), "utf8"))]));
const localeKeys = new Set(localeNames.flatMap((l) => Object.keys(locales[l])));
check("locale key parity en/uk/ru", localeNames.every((l) => [...localeKeys].every((k) => locales[l][k]?.message)), "");
for (const browser of ["chrome", "opera", "firefox"]) {
  const file = `browsers/${browser}/manifest.json`;
  const text = readFileSync(join(root, file), "utf8");
  const manifest = JSON.parse(text);
  check(`${file}: default_locale set with existing folder`, manifest.default_locale === "en" && existsSync(join(root, "src/_locales/en/messages.json")));
  const tokens = [...text.matchAll(/__MSG_(\w+)__/g)].map((m) => m[1]);
  check(`${file}: has localized description + 3 commands`, tokens.length === 4, tokens.join(","));
  const missing = tokens.filter((k) => !localeNames.every((l) => locales[l][k]?.message));
  check(`${file}: all __MSG_ tokens exist in every locale`, missing.length === 0, missing.join(","));
  check(`${file}: no leftover hardcoded Cyrillic`, !cyrillic.test(text));
}

// Localized shortcut-update failure in popup (Firefox-like env with failing update)
{
  const dom2 = new JSDOM(html, { runScripts: "outside-only", url: "chrome-extension://test/popup.html", pretendToBeVisual: true });
  const w = dom2.window;
  w.chrome = {
    storage: { local: { get: async (d) => ({ ...d }), set: async () => {} }, onChanged: { addListener: () => {} } },
    runtime: { sendMessage: async () => ({ ok: false, code: "update-failed", error: "Failed to update shortcut" }) },
    tabs: { create: async () => ({}) },
    commands: { getAll: async () => [], update: async () => {} }
  };
  w.browser = { commands: w.chrome.commands };
  w.eval(popupSource);
  await tick();
  const langSel = w.document.getElementById("language");
  langSel.value = "en";
  langSel.dispatchEvent(new w.Event("change", { bubbles: true }));
  await tick();
  w.document.getElementById("shortcut").value = "Ctrl+Shift+Q";
  w.document.getElementById("apply-shortcut").click();
  await tick();
  check("EN: failed update shows localized error, not raw text", w.document.getElementById("status").textContent === "Could not change the keyboard shortcut", w.document.getElementById("status").textContent);
}

console.log(failures === 0 ? "\nALL I18N CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures ? 1 : 0);
