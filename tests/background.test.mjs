// Background message-handler tests: shortcut updates across browser environments.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const backgroundSource = readFileSync(join(root, "src/background.js"), "utf8");
const popupSource = readFileSync(join(root, "src/popup.js"), "utf8");

let failures = 0;
function check(name, condition, extra = "") {
  if (condition) console.log(`PASS: ${name}`);
  else { failures += 1; console.log(`FAIL: ${name} ${extra}`); }
}

function makeChromeStub() {
  const listeners = {};
  return {
    listeners,
    api: {
      runtime: {
        lastError: undefined,
        onInstalled: { addListener: () => {} },
        onMessage: { addListener: (fn) => { listeners.message = fn; } }
      },
      alarms: { onAlarm: { addListener: () => {} }, clear: async () => true, create: async () => {} },
      storage: { onChanged: { addListener: () => {} }, local: { get: async (d) => ({ ...d }), set: async () => {} } },
      commands: { onCommand: { addListener: () => {} }, getAll: async () => [{ name: "analyze-screen", shortcut: "Alt+Q" }] },
      action: { onClicked: { addListener: () => {} } }
    }
  };
}

function loadBackground(chromeStub, browserGlobal) {
  globalThis.chrome = chromeStub;
  if (browserGlobal) globalThis.browser = browserGlobal;
  else delete globalThis.browser;
  new Function(backgroundSource)();
}

function sendUpdateShortcut(stub, shortcut = "Ctrl+Shift+Q", commandName = "analyze-screen") {
  return new Promise((resolve) => {
    const keepAlive = stub.listeners.message({ type: "update-shortcut", commandName, shortcut }, {}, resolve);
    if (keepAlive !== true) resolve({ ok: false, code: "no-async-response" });
  });
}

// Chrome: commands.update does not exist
{
  const stub = makeChromeStub();
  loadBackground(stub.api);
  const response = await sendUpdateShortcut(stub);
  check("Chrome: responds not-ok", response.ok === false, JSON.stringify(response));
  check("Chrome: coded as shortcuts-unsupported", response.code === "shortcuts-unsupported", JSON.stringify(response));
  check("Chrome: no misleading Zen message", !/Zen/i.test(response.error || ""), JSON.stringify(response));
}

// Chromium uninstall command
{
  const stub = makeChromeStub();
  loadBackground(stub.api);
  const response = await sendUpdateShortcut(stub, "Alt+Shift+K", "uninstall-extension");
  check("Chromium uninstall command: coded fallback", response.ok === false && response.code === "shortcuts-unsupported", JSON.stringify(response));
}

// Firefox: browser.commands.update promise-style
{
  const stub = makeChromeStub();
  const calls = [];
  loadBackground(stub.api, { commands: { update: async (details) => { calls.push(details); } } });
  const response = await sendUpdateShortcut(stub, "Ctrl+Alt+P");
  check("Firefox: update succeeds", response.ok === true, JSON.stringify(response));
  check("Firefox: update called with correct details", calls.length === 1 && calls[0].name === "analyze-screen" && calls[0].shortcut === "Ctrl+Alt+P", JSON.stringify(calls));
}

// Callback-style update, success
{
  const stub = makeChromeStub();
  loadBackground(stub.api, { commands: { update: function (details, callback) { callback(); } } });
  const response = await sendUpdateShortcut(stub);
  check("Callback-style update: succeeds", response.ok === true, JSON.stringify(response));
}

// Callback-style update reports runtime.lastError
{
  const stub = makeChromeStub();
  loadBackground(stub.api, { commands: { update: function (details, callback) { stub.api.runtime.lastError = { message: "Invalid shortcut" }; callback(); stub.api.runtime.lastError = undefined; } } });
  const response = await sendUpdateShortcut(stub);
  check("Callback-style update: error propagated with code", response.ok === false && response.code === "update-failed" && response.error === "Invalid shortcut", JSON.stringify(response));
}

// Zen-like Firefox fork without commands.update
{
  const stub = makeChromeStub();
  loadBackground(stub.api, { commands: { getAll: async () => [] }, runtime: { getBrowserInfo: async () => ({ name: "Zen" }) } });
  const response = await sendUpdateShortcut(stub);
  check("Zen-like fork: coded fallback instead of crash", response.ok === false && response.code === "shortcuts-unsupported", JSON.stringify(response));
}

// Popup helper: getShortcutSettingsUrl per browser
{
  const match = popupSource.match(/function getShortcutSettingsUrl\(\) \{[\s\S]*?\n\}/);
  check("popup: getShortcutSettingsUrl exists", Boolean(match));
  const fnSource = match[0];
  const cases = [
    { name: "Chrome", ua: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36", brave: undefined, browser: undefined, expected: "chrome://extensions/shortcuts" },
    { name: "Opera GX", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 OPR/115.0.0.0", brave: undefined, browser: undefined, expected: "opera://extensions/shortcuts" },
    { name: "Edge", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0", brave: undefined, browser: undefined, expected: "edge://extensions/shortcuts" },
    { name: "Brave", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36", brave: { isBrave: async () => true }, browser: undefined, expected: "brave://extensions/shortcuts" },
    { name: "Firefox/Zen", ua: "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0", brave: undefined, browser: { runtime: { getBrowserInfo: async () => ({}) } }, expected: "about:addons" }
  ];
  for (const testCase of cases) {
    Object.defineProperty(globalThis, "navigator", { value: { userAgent: testCase.ua, brave: testCase.brave }, configurable: true });
    if (testCase.browser) globalThis.browser = testCase.browser;
    else delete globalThis.browser;
    const url = new Function(`${fnSource}; return getShortcutSettingsUrl();`)();
    check(`popup settings URL: ${testCase.name}`, url === testCase.expected, `got ${url}`);
  }
}

check("repo: Zen error string removed from background.js", !backgroundSource.includes("Zen не поддерживает"));

console.log(failures === 0 ? "\nALL BACKGROUND TESTS PASSED" : `\n${failures} TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
