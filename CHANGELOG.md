# Changelog

All notable documentation and repository presentation changes are recorded here.

## [Unreleased]

### Localization

- Added `_locales/` (English, Ukrainian, Russian) and `default_locale` to all manifests, so the extension description and the shortcut names on the browser's own pages (`chrome://extensions/shortcuts`, `about:addons`, etc.) follow the browser UI language instead of being Russian-only.
- Localized the remaining hardcoded accessibility labels in the popup (interface language selector, easter egg, work-mode switch, answer-position switch) via a new `data-i18n-aria-label` pass.
- Fixed the mixed Russian/Ukrainian "shortcut applied" status (`Горячую клавішу встановлено` → `Горячая клавиша установлена`).
- Shortcut-update failures now show a localized message in the popup instead of a raw Russian/English error; the raw error stays in the console.
- Corrected the popup's initial `lang` attribute to `uk`, matching the default interface language.

### Fixed

- Applying a hotkey in Chrome/Opera no longer fails with the misleading "Zen does not support programmatic shortcut configuration" error. `commands.update()` is a Firefox-only API; browsers without it now get a localized explanation and the apply buttons become **Open settings**, opening the browser's own shortcut page (`chrome://extensions/shortcuts`, `opera://extensions/shortcuts`, `edge://extensions/shortcuts`, `brave://extensions/shortcuts`, or `about:addons` on Firefox-family browsers such as Zen).
- The `update-shortcut` background handler no longer throws synchronously when the API is missing, so the popup always receives a coded response instead of a closed message port.

### Documentation

- Corrected Releases links to the current repository.
- Added consistent project-structure documentation to all language versions of the README.
- Added a link to the changelog from the README files.
- Documented the browser manifests, extension entry points, icons, and Firefox package.

### Scope

These updates cover documentation and the shortcut-configuration fallback described above. Permissions, manifests, Gemini API handling, self-uninstall behavior, and request accounting were not changed.
