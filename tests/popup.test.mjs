// Popup functional tests against the real popup.html + popup.js (jsdom).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = fileURLToPath(new URL("..", import.meta.url));
const html = readFileSync(join(root, "src/popup.html"), "utf8");
const popupSource = readFileSync(join(root, "src/popup.js"), "utf8");

let failures = 0;
const check = (name, cond, extra = "") => { if (cond) console.log(`PASS: ${name}`); else { failures++; console.log(`FAIL: ${name} ${extra}`); } };
const tick = () => new Promise((r) => setTimeout(r, 30));

function makeDom({ firefox = false, opera = false } = {}) {
  const dom = new JSDOM(html, { runScripts: "outside-only", url: "chrome-extension://test/popup.html", pretendToBeVisual: true });
  const { window } = dom;
  const calls = { tabsCreate: [], messages: [], commandUpdates: [] };
  const commands = { getAll: async () => [{ name: "analyze-screen", shortcut: "Alt+Q" }, { name: "uninstall-extension", shortcut: "Alt+Shift+K" }] };
  if (firefox) commands.update = async (details) => { calls.commandUpdates.push(details); };
  window.chrome = {
    storage: { local: { get: async (d) => ({ ...d }), set: async () => {} }, onChanged: { addListener: () => {} } },
    runtime: { sendMessage: async (m) => { calls.messages.push(m); return { ok: true, shortcut: m.shortcut }; } },
    tabs: { create: (opts) => { calls.tabsCreate.push(opts); return Promise.resolve({}); } },
    commands
  };
  if (firefox) window.browser = { commands, runtime: { getBrowserInfo: async () => ({ name: "Firefox" }) } };
  Object.defineProperty(window.navigator, "userAgent", { value: opera ? "Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36 OPR/115.0.0.0" : "Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36", configurable: true });
  window.eval(popupSource);
  return { window, calls };
}

// Chrome-like: no commands.update
{
  const { window, calls } = makeDom();
  await tick();
  const doc = window.document;
  const applyBtn = doc.getElementById("apply-shortcut");
  const uninstallBtn = doc.getElementById("apply-uninstall-shortcut");
  const help = doc.querySelector('small[data-i18n="shortcutHelp"]');
  check("Chrome: apply button relabeled (uk default)", applyBtn.textContent === "Перейти до налаштувань", applyBtn.textContent);
  check("Chrome: uninstall button relabeled", uninstallBtn.textContent === "Перейти до налаштувань", uninstallBtn.textContent);
  check("Chrome: help text explains browser limitation", help.textContent.includes("chrome://extensions/shortcuts"), help.textContent);
  check("Chrome: current shortcut still loaded", doc.getElementById("shortcut").value === "Alt+Q", doc.getElementById("shortcut").value);

  applyBtn.click();
  await tick();
  check("Chrome: click opens chrome://extensions/shortcuts", calls.tabsCreate.length === 1 && calls.tabsCreate[0].url === "chrome://extensions/shortcuts", JSON.stringify(calls.tabsCreate));
  check("Chrome: no doomed update-shortcut message sent", calls.messages.length === 0, JSON.stringify(calls.messages));

  uninstallBtn.click();
  await tick();
  check("Chrome: uninstall button also opens settings", calls.tabsCreate.length === 2 && calls.tabsCreate[1].url === "chrome://extensions/shortcuts");

  const input = doc.getElementById("shortcut");
  input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await tick();
  check("Chrome: Enter key opens settings instead of erroring", calls.tabsCreate.length === 3 && calls.messages.length === 0);

  const lang = doc.getElementById("language");
  lang.value = "en";
  lang.dispatchEvent(new window.Event("change", { bubbles: true }));
  await tick();
  check("Chrome: labels survive language switch (en)", applyBtn.textContent === "Open settings", applyBtn.textContent);
  check("Chrome: help text localized after switch", help.textContent.includes("doesn't let the extension") && help.textContent.includes("chrome://extensions/shortcuts"), help.textContent);
}

// Opera-like
{
  const { window, calls } = makeDom({ opera: true });
  await tick();
  window.document.getElementById("apply-shortcut").click();
  await tick();
  check("Opera: opens opera://extensions/shortcuts", calls.tabsCreate[0]?.url === "opera://extensions/shortcuts", JSON.stringify(calls.tabsCreate));
}

// Firefox-like: commands.update exists, normal flow preserved
{
  const { window, calls } = makeDom({ firefox: true });
  await tick();
  const doc = window.document;
  const applyBtn = doc.getElementById("apply-shortcut");
  check("Firefox: apply button keeps normal label", applyBtn.textContent === "Застосувати гарячу клавішу", applyBtn.textContent);
  doc.getElementById("shortcut").value = "Ctrl+Shift+Q";
  applyBtn.click();
  await tick();
  check("Firefox: update-shortcut message sent", calls.messages.length === 1 && calls.messages[0].type === "update-shortcut" && calls.messages[0].shortcut === "Ctrl+Shift+Q", JSON.stringify(calls.messages));
  check("Firefox: no settings tab opened", calls.tabsCreate.length === 0);
  check("Firefox: success status shown", doc.getElementById("status").textContent === "Гарячу клавішу встановлено", doc.getElementById("status").textContent);
}

console.log(failures === 0 ? "\nALL POPUP TESTS PASSED" : `\n${failures} TEST(S) FAILED`);
process.exit(failures ? 1 : 0);
