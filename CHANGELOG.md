# Changelog

All notable documentation and repository presentation changes are recorded here.

## [Unreleased]

### Fixed

- Replaced the hard-coded “Zen does not support programmatic shortcut configuration” error with browser-specific, localized guidance. The message no longer names Zen when the popup runs in Chrome, Opera, or another Chromium browser.
- Firefox and Zen users now get the manual route (`about:addons` → gear menu → Manage Extension Shortcuts), the typed combination stays selected for copying, and it is placed on the clipboard when the browser allows it.
- Shortcut failures report a structured code instead of a raw API string, so rejected combinations, an unresponsive background service worker, and unsupported browsers each show their own message.
- Shortcut reads and writes no longer rely on the `chrome` global alone; both the popup and the background resolve `browser.commands`/`chrome.commands` defensively, and a synchronous API failure now becomes a normal error response instead of a closed message port.
- Shortcut inputs stay empty when a command has no assigned combination, so the localized placeholder example is shown instead of the “Not assigned” label being stored as if it were a shortcut.

### Documentation

- Corrected Releases links to the current repository.
- Added consistent project-structure documentation to all language versions of the README.
- Added a link to the changelog from the README files.
- Documented the browser manifests, extension entry points, icons, and Firefox package.
- Explained where shortcuts can be edited in Chromium browsers versus Firefox and Zen in every language version of the README.

### Scope

This changelog entry contains the shortcut configuration fix described above plus documentation updates. Capture behavior, permissions, manifests, Gemini API handling, self-uninstall behavior, and request accounting were not changed.
