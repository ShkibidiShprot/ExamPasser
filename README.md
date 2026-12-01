# ExamPasser

> A minimalist cross-browser extension for analyzing the visible area of your screen with the Gemini API.

ExamPasser captures the current tab manually or on a schedule, sends the screenshot to Gemini, and displays a compact answer in the bottom-right corner of the page.

**Languages:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Features

- Manifest V3.
- Supports Chrome, Opera/Opera GX, Firefox, and Zen Browser.
- Visible-area screenshot analysis.
- Manual hotkey mode.
- Automatic capture mode with an interval starting at 20 seconds.
- Compact overlay isolated with a closed Shadow DOM.
- Ukrainian, Russian, and English interface.
- Fast `gemini-3.5-flash-lite` model.
- Adjustable answer opacity.
- API key and settings stored locally in the browser.

## Get a Gemini API key

1. Open [Google AI Studio](https://aistudio.google.com/apikey).
2. Sign in with your Google account.
3. Click **Create API key**.
4. Copy the key and paste it into ExamPasser.
5. Click **Save settings**.

Never publish or share your API key. Each user should use their own key.

## Install on Chrome or Opera GX

For a ready-made package, open the [Releases](https://github.com/ShkibidiShprot/ExamPasser/releases) page and download:

- `ExamPasser-Chrome.zip` for Chrome;
- `ExamPasser-Opera.zip` for Opera GX.

To build and load an unpacked version:

1. Download or clone this repository.
2. Install [Node.js](https://nodejs.org/) 20+ and run `npm run build` (or `node scripts/build.mjs`). This assembles `dist/chrome/` and `dist/opera/`.
3. Open `chrome://extensions` in Chrome or `opera://extensions` in Opera GX.
4. Enable **Developer mode**.
5. Click **Load unpacked** and select `dist/chrome` (or `dist/opera`).
6. Pin ExamPasser to the browser toolbar.

Keep the selected folder in place because the browser loads the extension directly from it.

## Install on Firefox or Zen Browser

For a ready-made package, download `FireFox_signed.xpi` from the [Releases](https://github.com/ShkibidiShprot/ExamPasser/releases) page. This file is already signed by Mozilla and can be installed directly in Firefox or Zen Browser.

1. Open `about:addons`.
2. Select the gear menu → **Install Add-on From File**.
3. Choose `FireFox_signed.xpi`.

To load the current development build instead, run `npm run build`, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, and select `dist/firefox/manifest.json`.

## Controls

- Default command: `Alt+Q`.
- Alternative command: `Alt+Shift+Q`.
- Self-uninstall command: `Alt+Shift+K` without an additional confirmation.
- In Firefox, custom shortcuts can be applied right from the extension popup.
- Chrome, Opera, and other Chromium browsers do not allow extensions to rebind shortcuts programmatically. Use the **Open settings** button in the popup, or open `chrome://extensions/shortcuts` (`opera://extensions/shortcuts` in Opera) and assign the key for ExamPasser there.
- Manual mode starts an analysis with a hotkey.
- Automatic mode starts analyses at the selected interval.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the project history.

## Project structure

- `src/` — shared extension source used by every browser.
  - `background.js` — background logic, screenshots, scheduling, and Gemini requests.
  - `content.js` — isolated answer overlay.
  - `popup.html` / `popup.js` — settings UI and logic.
  - `_locales/` — English, Ukrainian, and Russian strings for the browser-native pages (extension description and shortcut names); the language follows the browser UI language.
  - `icons/` — extension icons.
- `browsers/` — one folder per browser, each with its own `manifest.json` (and any browser-specific overrides): `chrome/`, `opera/`, `firefox/` (also used by Zen Browser).
- `scripts/build.mjs` — assembles `dist/<browser>/` from `src/` plus the browser's manifest, and validates the result.
- `tests/` — automated checks (`npm test`).
- `packages/FireFox_signed.xpi` — the Mozilla-signed Firefox package attached to releases.
- `dist/` — build output (gitignored).
- `.github/workflows/` — CI (tests + build) and release packaging.

## Development

```bash
npm install     # install dev dependencies (jsdom for tests)
npm test        # run the background, popup, and localization checks
npm run build   # build dist/chrome, dist/opera, dist/firefox
```

## Privacy

Screenshots are sent to the Google Gemini API only when an analysis is started. ExamPasser has no own server. The API key, language, work mode, and other settings are stored in the browser's local storage.

## License

ExamPasser is distributed under the [ExamPasser Personal Use License](LICENSE.md).

Personal, non-commercial use of the unmodified extension is allowed. Copying, modifying, redistributing, selling, or publishing the extension requires prior written permission from the copyright holder.
