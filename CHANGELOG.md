# Changelog

All notable documentation and repository presentation changes are recorded here.

## [Unreleased]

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
