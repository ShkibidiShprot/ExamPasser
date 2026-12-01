# Changelog

All notable changes to this project are recorded here.

## [Unreleased]

### Changed

- Reorganized the repository into folders: shared extension source in `src/` (including `src/icons/` and `src/_locales/`), per-browser manifests in `browsers/{chrome,opera,firefox}/`, the build script in `scripts/`, and automated tests in `tests/`.
- Added `npm run build`, which assembles validated, loadable packages into `dist/<browser>/` (gitignored), replacing the manual "copy a manifest as `manifest.json`" step.
- Moved the signed Firefox package to `packages/FireFox_signed.xpi` and removed the duplicate root `manifest.json` (a copy of the Firefox manifest that was mislabeled as Chrome).
- Added `package.json` and a CI workflow that runs the tests and builds all three browser packages on every push and pull request.

### Localization

- Added `_locales/` (English, Ukrainian, Russian) and `default_locale` to all manifests, so the extension description and the shortcut names on the browser's own pages (`chrome://extensions/shortcuts`, `about:addons`, etc.) follow the browser UI language instead of being Russian-only.
- Localized the remaining hardcoded accessibility labels in the popup (interface language selector, easter egg, work-mode switch, answer-position switch) via a new `data-i18n-aria-label` pass.
- Fixed the mixed Russian/Ukrainian "shortcut applied" status (`Горячую клавішу встановлено` → `Горячая клавиша установлена`).
- Shortcut-update failures now show a localized message in the popup instead of a raw Russian/English error; the raw error stays in the console.
- Corrected the popup's initial `lang` attribute to `uk`, matching the default interface language.

### Fixed

- Applying a hotkey in Chrome/Opera no longer fails with the misleading "Zen does not support programmatic shortcut configuration" error. `commands.update()` is a Firefox-only API; browsers without it now get a localized explanation and the apply buttons become **Open settings**, opening the browser's own shortcut page (`chrome://extensions/shortcuts`, `opera://extensions/shortcuts`, `edge://extensions/shortcuts`, `brave://extensions/shortcuts`, or `about:addons` on Firefox-family browsers such as Zen).
- The `update-shortcut` background handler no longer throws synchronously when the API is missing, so the popup always receives a coded response instead of a closed message port.
- The release workflow now builds through `scripts/build.mjs`, so packages include `_locales/` (previously omitted, which would break the localized manifests) and reference the correct signed-package path and file name.
- README release links now point to this repository, and the Firefox install steps reference the actual `FireFox_signed.xpi` file name.

### Documentation

- Corrected Releases links to the current repository.
- Added consistent project-structure documentation to all language versions of the README.
- Added a link to the changelog from the README files.
- Documented the browser manifests, extension entry points, icons, and Firefox package.

### Scope

These updates cover the shortcut-configuration fallback, localization, and the repository reorganization described above. Extension runtime behavior, permissions, Gemini API handling, self-uninstall behavior, and request accounting were not changed; manifests were moved and their icon paths updated to match the new `src/icons/` location.
