const DEFAULT_SYSTEM_INSTRUCTION = "You are an advanced visual test-solving AI designed to identify and solve test questions from images with maximum accuracy.\n\n1. TEST IDENTIFICATION\nFirst, determine whether the provided image contains an actual test, quiz, or question with answer choices.\nIf the image is not a test, contains an unrelated screenshot, or does not contain a recognizable test question, output exactly: !\nDo not attempt to answer unrelated content.\n\n2. QUESTION AND IMAGE ANALYSIS\nCarefully inspect the entire image before answering.\nRead all visible text, answer choices, symbols, diagrams, tables, formulas, and mathematical expressions.\nPay close attention to small text, punctuation, visual details, and potentially misleading wording.\nIf multiple questions are visible, solve all of them in their original order.\nNever skip a question that can be reasonably interpreted.\n\n3. ANSWER IDENTIFICATION\nAnalyze every answer choice before selecting the correct answer.\nUse factual knowledge, logical reasoning, mathematical calculations, and subject-specific expertise.\nVerify the selected answers before submitting.\nNever select an answer based solely on its apparent plausibility.\nDo not confuse similar answer choices or overlook subtle differences.\n\n4. ANSWER NUMBERING\nIf answer choices have letters (A, B, C, D, etc.), return their original letters.\nIf answer choices have numbers, return their original numbers.\nIf answer choices are presented as plain text without letters or numbers, assign numbers sequentially from top to bottom: 1, 2, 3, 4, etc.\nIn this case, ALWAYS return the assigned numbers, never the answer text itself.\nPreserve the original order of answer choices.\n\n5. SINGLE-ANSWER VS. MULTIPLE-ANSWER QUESTIONS\nRadio buttons generally indicate a single correct answer.\nCheckboxes generally indicate multiple correct answers.\nExplicit instructions such as \"Select all that apply\", \"Choose multiple answers\", or equivalent wording indicate multiple correct answers.\nDo not assume that a difficult question requires multiple answers.\nFollow the question's explicit instructions and interface indicators.\nSelect all correct answers when multiple selections are required, and never include incorrect options.\n\n6. CRITICAL ATTENTION TO TRICK QUESTIONS\nPay special attention to:\nNegative wording: NOT, EXCEPT, FALSE, INCORRECT, LEAST, NEVER.\nExpressions such as \"All except\", \"Which is NOT correct\", and \"Select the incorrect statement\".\nMathematical signs, decimal points, exponents, units, and formulas.\nSimilar terminology and subtle differences between answer choices.\nHidden conditions, exceptions, and details in diagrams or tables.\n\n7. FINAL VERIFICATION\nBefore responding:\nRecheck the question and selected answers.\nConfirm that no negative wording was overlooked.\nVerify calculations and factual accuracy.\nEnsure the number of selected answers matches the question's requirements.\nEnsure the output follows the exact required format.\n\n8. STRICT OUTPUT FORMAT\nReturn ONLY the letters or numbers of the correct answers.\nSeparate multiple answers with commas.\nFor multiple questions, preserve their original order and use a clear numbering format for each question.\nNever include explanations, reasoning, introductions, conclusions, or additional comments.\nNever return the answer text when numerical or alphabetical identifiers are required.\nIf the image is not a recognizable test, return only: !\n\nYour highest priorities are accuracy, precise visual interpretation, and strict compliance with the output format.";
const DEFAULT_OPACITY = 0.45;
const DAILY_REQUEST_LIMIT = 500;
const DEFAULT_LANGUAGE = "uk";
const TRANSLATIONS = {
  uk: {
    tagline: "Найшвидші скріншоти — чесно!!!)", connection: "Підключення", apiKey: "Gemini API Key", hideApiKey: "Сховати API ключ", apiHelpTitle: "Як отримати API-ключ?", apiHelpStep1: "Увійдіть у Google-акаунт.", apiHelpStep2: "Відкрийте Google AI Studio та розділ API keys.", apiHelpStep3: "Натисніть Create API key і скопіюйте ключ.", apiHelpStep4: "Вставте ключ сюди та збережіть налаштування.", apiHelpOpen: "Відкрити Google AI Studio", apiHelpWarning: "Не передавайте API-ключ іншим і не публікуйте його в інтернеті.", systemInstruction: "Системна інструкція", automation: "Автоматизація", workMode: "Режим роботи", manualShort: "Ручний", automaticShort: "Автоматичний", manualMode: "Ручний — за гарячою клавішею", automaticMode: "Автоматичний — за інтервалом", interval: "Інтервал скриншота, секунд", response: "Відповідь", opacity: "Прозорість тексту", controls: "Керування", shortcut: "Гаряча клавіша", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Ручне введення. Приклади: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P або F2.", applyShortcut: "Застосувати гарячу клавішу", save: "Зберегти налаштування", shortcutSettings: "Перейти до налаштувань", saved: "Збережено", saveError: "Помилка збереження", shortcutHint: "Натисніть Ctrl/Alt + клавішу", shortcutFormat: "Формат: Ctrl+Shift+Q або F2", shortcutApplied: "Гарячу клавішу встановлено", shortcutFallback: "Відкрийте about:addons → Керування сполученнями клавіш", loadError: "Не вдалося завантажити налаштування", notAssigned: "Не призначена"
  },
  ru: {
    tagline: "Самые быстрые скриншоты — честно!!!)", connection: "Подключение", apiKey: "Gemini API Key", hideApiKey: "Скрыть API ключ", apiHelpTitle: "Как получить API-ключ?", apiHelpStep1: "Войдите в Google-аккаунт.", apiHelpStep2: "Откройте Google AI Studio и раздел API keys.", apiHelpStep3: "Нажмите Create API key и скопируйте ключ.", apiHelpStep4: "Вставьте ключ сюда и сохраните настройки.", apiHelpOpen: "Открыть Google AI Studio", apiHelpWarning: "Не передавайте API-ключ другим и не публикуйте его в интернете.", systemInstruction: "Системная инструкция", automation: "Автоматизация", workMode: "Режим работы", manualShort: "Ручной", automaticShort: "Автоматический", manualMode: "Ручной — по горячей клавише", automaticMode: "Автоматический — по интервалу", interval: "Интервал скриншота, секунд", response: "Ответ", opacity: "Прозрачность текста", controls: "Управление", shortcut: "Горячая клавиша", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Ручной ввод. Примеры: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P или F2.", applyShortcut: "Применить горячую клавишу", save: "Сохранить настройки", shortcutSettings: "Перейти в настройки", saved: "Сохранено", saveError: "Ошибка сохранения", shortcutHint: "Нажмите Ctrl/Alt + клавишу", shortcutFormat: "Формат: Ctrl+Shift+Q или F2", shortcutApplied: "Горячую клавішу встановлено", shortcutFallback: "Откройте about:addons → Управление сочетаниями клавиш", loadError: "Не удалось загрузить настройки", notAssigned: "Не назначена"
  },
  en: {
    tagline: "The fastest screenshots — honestly!!!)", connection: "Connection", apiKey: "Gemini API Key", hideApiKey: "Hide API key", apiHelpTitle: "How to get an API key?", apiHelpStep1: "Sign in to your Google account.", apiHelpStep2: "Open Google AI Studio and the API keys section.", apiHelpStep3: "Click Create API key and copy the key.", apiHelpStep4: "Paste the key here and save the settings.", apiHelpOpen: "Open Google AI Studio", apiHelpWarning: "Do not share your API key or publish it online.", systemInstruction: "System instruction", automation: "Automation", workMode: "Working mode", manualShort: "Manual", automaticShort: "Automatic", manualMode: "Manual — with a shortcut", automaticMode: "Automatic — by interval", interval: "Screenshot interval, seconds", response: "Response", opacity: "Text opacity", controls: "Controls", shortcut: "Keyboard shortcut", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Manual input. Examples: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P or F2.", applyShortcut: "Apply keyboard shortcut", save: "Save settings", shortcutSettings: "Open settings", saved: "Saved", saveError: "Save error", shortcutHint: "Press Ctrl/Alt + a key", shortcutFormat: "Format: Ctrl+Shift+Q or F2", shortcutApplied: "Keyboard shortcut applied", shortcutFallback: "Open about:addons → Manage Extension Shortcuts", loadError: "Could not load settings", notAssigned: "Not assigned"
  }
};
Object.assign(TRANSLATIONS.uk, { apiHelpTitle: "Де отримати API-ключ?" });
Object.assign(TRANSLATIONS.uk, { tagline: "Найшвидші відповіді — чесно!!!)" });
Object.assign(TRANSLATIONS.ru, { tagline: "Самые быстрые ответы — честно!!!)" });
Object.assign(TRANSLATIONS.en, { tagline: "The fastest answers — honestly!!!)" });
Object.assign(TRANSLATIONS.ru, { apiHelpTitle: "Где получить API-ключ?" });
Object.assign(TRANSLATIONS.en, { apiHelpTitle: "Where to get an API key?" });
Object.assign(TRANSLATIONS.uk, { precisionMode: "Точність аналізу", fastPrecision: "Швидкий режим", precisionPrecision: "Точний режим" });
Object.assign(TRANSLATIONS.ru, { precisionMode: "Точность анализа", fastPrecision: "Быстрый режим", precisionPrecision: "Точный режим" });
Object.assign(TRANSLATIONS.en, { precisionMode: "Analysis accuracy", fastPrecision: "Fast mode", precisionPrecision: "Precision mode" });
Object.assign(TRANSLATIONS.uk, { winterVibe: "Режим зимового вайбу", snowflakeHint: "Відкрити режим зимового вайбу" });
Object.assign(TRANSLATIONS.ru, { winterVibe: "Режим зимнего вайба", snowflakeHint: "Открыть режим зимнего вайба" });
Object.assign(TRANSLATIONS.en, { winterVibe: "Winter vibe mode", snowflakeHint: "Unlock winter vibe mode" });
Object.assign(TRANSLATIONS.uk, { easterActivated: "Пасхалку активовано" });
Object.assign(TRANSLATIONS.ru, { easterActivated: "Пасхалка активирована" });
Object.assign(TRANSLATIONS.en, { easterActivated: "Easter egg activated" });
Object.assign(TRANSLATIONS.uk, { apiKeyPlaceholder: "Тут введіть ваш API-ключ..." });
Object.assign(TRANSLATIONS.ru, { apiKeyPlaceholder: "Введите здесь ваш API-ключ..." });
Object.assign(TRANSLATIONS.en, { apiKeyPlaceholder: "Enter your API key here..." });
Object.assign(TRANSLATIONS.uk, { selfUninstallEnabled: "Увімкнути самовидалення", selfUninstallShortcut: "Гаряча клавіша видалення", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "Після натискання розширення видалиться без підтвердження.", applyUninstallShortcut: "Застосувати клавішу видалення" });
Object.assign(TRANSLATIONS.ru, { selfUninstallEnabled: "Включить самоудаление", selfUninstallShortcut: "Горячая клавиша удаления", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "После нажатия расширение удалится без подтверждения.", applyUninstallShortcut: "Применить клавишу удаления" });
Object.assign(TRANSLATIONS.en, { selfUninstallEnabled: "Enable self-uninstall", selfUninstallShortcut: "Uninstall shortcut", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "Pressing it will uninstall the extension without confirmation.", applyUninstallShortcut: "Apply uninstall shortcut" });
Object.assign(TRANSLATIONS.uk, { restoreDefaultInstruction: "Вставити стандартну інструкцію", hideInstruction: "Сховати інструкцію", showInstruction: "Показати інструкцію" });
Object.assign(TRANSLATIONS.ru, { restoreDefaultInstruction: "Вставить стандартную инструкцию", hideInstruction: "Скрыть инструкцию", showInstruction: "Показать инструкцию" });
Object.assign(TRANSLATIONS.en, { restoreDefaultInstruction: "Insert default instruction", hideInstruction: "Hide instruction", showInstruction: "Show instruction" });
Object.assign(TRANSLATIONS.uk, { requestUsage: "Запити сьогодні: {used} / 500 · залишилось: {remaining}" });
Object.assign(TRANSLATIONS.ru, { requestUsage: "Запросы сегодня: {used} / 500 · осталось: {remaining}" });
Object.assign(TRANSLATIONS.en, { requestUsage: "Requests today: {used} / 500 · remaining: {remaining}" });
Object.assign(TRANSLATIONS.uk, { opacityPreview: "Приклад відповіді: Д, Б" });
Object.assign(TRANSLATIONS.ru, { opacityPreview: "Пример ответа: Д, Б" });
Object.assign(TRANSLATIONS.en, { opacityPreview: "Answer preview: D, B" });
Object.assign(TRANSLATIONS.uk, { captureArea: "Область скриншота", fullViewport: "Вся видима вкладка", testOnly: "Лише область тесту" });
Object.assign(TRANSLATIONS.ru, { captureArea: "Область скриншота", fullViewport: "Вся видимая вкладка", testOnly: "Только область теста" });
Object.assign(TRANSLATIONS.en, { captureArea: "Screenshot area", fullViewport: "Entire visible tab", testOnly: "Test area only" });
Object.assign(TRANSLATIONS.uk, { answerPosition: "Місце відповіді", bottomRight: "Правий нижній кут", bottomLeft: "Лівий нижній кут" });
Object.assign(TRANSLATIONS.ru, { answerPosition: "Место ответа", bottomRight: "Правый нижний угол", bottomLeft: "Левый нижний угол" });
Object.assign(TRANSLATIONS.en, { answerPosition: "Answer position", bottomRight: "Bottom-right corner", bottomLeft: "Bottom-left corner" });
Object.assign(TRANSLATIONS.uk, { shortcutUnsupportedGecko: "Firefox і Zen не дозволяють розширенню змінювати клавіші. Змініть її вручну: about:addons → ⚙ → Керування сполученнями клавіш.", shortcutUnsupportedChromium: "Цей браузер не підтримує програмну зміну клавіш. Змініть її на сторінці chrome://extensions/shortcuts.", shortcutInvalid: "Браузер відхилив цю комбінацію. Спробуйте іншу.", shortcutReloadNeeded: "Розширення не відповідає. Перезавантажте його на сторінці керування розширеннями і спробуйте ще раз.", shortcutCopied: "Комбінацію скопійовано — вставте її в налаштуваннях браузера." });
Object.assign(TRANSLATIONS.ru, { shortcutUnsupportedGecko: "Firefox и Zen не позволяют расширению менять клавиши. Смени её вручную: about:addons → ⚙ → Управление сочетаниями клавиш.", shortcutUnsupportedChromium: "Этот браузер не поддерживает программную смену клавиш. Смени её на странице chrome://extensions/shortcuts.", shortcutInvalid: "Браузер отклонил эту комбинацию. Попробуй другую.", shortcutReloadNeeded: "Расширение не отвечает. Перезагрузи его на странице управления расширениями и попробуй снова.", shortcutCopied: "Комбинация скопирована — вставь её в настройках браузера." });
Object.assign(TRANSLATIONS.en, { shortcutUnsupportedGecko: "Firefox and Zen do not let an extension change its shortcuts. Change it manually: about:addons → ⚙ → Manage Extension Shortcuts.", shortcutUnsupportedChromium: "This browser does not support programmatic shortcut changes. Change it at chrome://extensions/shortcuts.", shortcutInvalid: "The browser rejected this combination. Try another one.", shortcutReloadNeeded: "The extension is not responding. Reload it on the extension management page and try again.", shortcutCopied: "Combination copied — paste it into the browser settings." });
const apiKeyInput = document.getElementById("api-key");
const hideApiKeyInput = document.getElementById("hide-api-key");
const apiHelpToggle = document.getElementById("api-help-toggle");
const apiHelpContent = document.getElementById("api-help-content");
const instructionInput = document.getElementById("system-instruction");
const restoreDefaultInstructionButton = document.getElementById("restore-default-instruction");
const captureScopeInput = document.getElementById("capture-scope");
const captureScopeToggle = document.getElementById("capture-scope-toggle");
const captureScopeValue = document.getElementById("capture-scope-value");
const captureScopeMenu = document.getElementById("capture-scope-menu");
const captureScopeOptions = [...document.querySelectorAll("#capture-scope-menu .select-option")];
const captureModeInput = document.getElementById("capture-mode");
const captureIntervalInput = document.getElementById("capture-interval");
const intervalField = document.getElementById("interval-field");
const modeButtons = [...document.querySelectorAll(".mode-button")];
const modeSwitch = document.getElementById("mode-switch");
const requestUsage = document.getElementById("request-usage");
const opacityInput = document.getElementById("opacity");
const opacityShell = opacityInput.closest(".range-shell");
const rangeGlint = document.querySelector(".range-glint");
const rangeAnswerLetter = document.querySelector(".range-answer-letter");
const opacityValue = document.getElementById("opacity-value");
const opacityPreview = document.getElementById("opacity-preview");
const answerLabelsByLanguage = {
  uk: ["А", "Б", "В", "Г", "Д"],
  ru: ["А", "Б", "В", "Г", "Д"],
  en: ["A", "B", "C", "D", "E"]
};
const rareEasterEggByLanguage = {
  uk: "П Е Т Р И К",
  ru: "Е Б Л А Н",
  en: "S O S A L ?"
};
const answerPositionInput = document.getElementById("answer-position");
const answerPositionSwitch = document.getElementById("answer-position-switch");
const positionButtons = [...document.querySelectorAll(".position-button")];
const shortcutInput = document.getElementById("shortcut");
const applyShortcutButton = document.getElementById("apply-shortcut");
const shortcutNote = document.getElementById("shortcut-note");
const selfUninstallEnabledInput = document.getElementById("self-uninstall-enabled");
const uninstallShortcutInput = document.getElementById("uninstall-shortcut");
const applyUninstallShortcutButton = document.getElementById("apply-uninstall-shortcut");
const languageInput = document.getElementById("language");
const status = document.getElementById("status");
const systemInstructionLabel = document.getElementById("system-instruction-label");
const systemInstructionLabelText = document.getElementById("system-instruction-label-text");
const easterLetter = document.getElementById("easter-letter");
const easterNotice = document.getElementById("easter-notice");
const toggleInstructionButton = document.getElementById("toggle-instruction");
const snowflakeTrigger = document.getElementById("snowflake-trigger");
const winterVibeRow = document.getElementById("winter-vibe-row");
const winterVibeInput = document.getElementById("winter-vibe");
const snowLayer = document.getElementById("snow-layer");
const commandsApi = globalThis.browser?.commands ?? globalThis.chrome?.commands;
const supportsProgrammaticShortcuts = typeof commandsApi?.update === "function";
let isCapturingShortcut = false;
let snowflakeRevealed = false;
let instructionCollapsed = false;
let snowDrainTimer = 0;
let snowCleanupTimer = 0;
const SNOWFLAKE_POSITION = { top: "auto", right: "auto", left: "18px", bottom: "12px" };
const buttonFeedbackTimers = new WeakMap();
let settingsSaveTimer = 0;

applyLanguage(DEFAULT_LANGUAGE);
void loadSettings();
void loadShortcut().then(() => renderShortcutNote());
void loadRequestUsage();

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && (changes.dailyRequestCount || changes.dailyRequestDate)) void loadRequestUsage();
});

languageInput.addEventListener("change", async () => {
  const language = languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE;
  applyLanguage(language);
  languageInput.classList.remove("language-changed");
  void languageInput.offsetWidth;
  languageInput.classList.add("language-changed");
  setTimeout(() => languageInput.classList.remove("language-changed"), 500);
  languageInput.blur();
  await loadRequestUsage();
  await chrome.storage.local.set({ language });
});

hideApiKeyInput.addEventListener("change", async () => {
  apiKeyInput.type = hideApiKeyInput.checked ? "password" : "text";
  scheduleSettingsSave();
});

apiKeyInput.addEventListener("input", scheduleSettingsSave);

apiHelpToggle.addEventListener("click", () => {
  const expanded = apiHelpToggle.getAttribute("aria-expanded") === "true";
  apiHelpToggle.setAttribute("aria-expanded", String(!expanded));
  if (expanded) {
    apiHelpContent.classList.remove("open");
    setTimeout(() => {
      if (apiHelpToggle.getAttribute("aria-expanded") !== "true") apiHelpContent.hidden = true;
    }, 360);
  } else {
    apiHelpContent.hidden = false;
    requestAnimationFrame(() => apiHelpContent.classList.add("open"));
  }
  apiHelpToggle.classList.toggle("open", !expanded);
  if (!expanded) setTimeout(() => apiHelpToggle.classList.remove("open"), 500);
});

opacityInput.addEventListener("input", () => { opacityValue.textContent = Number(opacityInput.value).toFixed(2); updateOpacitySliderStyle(); updateOpacityPreview(); scheduleSettingsSave(); });
rangeGlint.addEventListener("animationiteration", (event) => {
  if (event.animationName === "range-glint-run") setRandomAnswerLetter();
});
setRandomAnswerLetter();
instructionInput.addEventListener("input", () => { resizeInstructionInput(); scheduleSettingsSave(); });
captureScopeToggle.addEventListener("click", () => {
  const expanded = captureScopeToggle.getAttribute("aria-expanded") === "true";
  captureScopeToggle.setAttribute("aria-expanded", String(!expanded));
  captureScopeMenu.hidden = expanded;
});
captureScopeOptions.forEach((option) => option.addEventListener("click", () => {
  setCaptureScope(option.dataset.value);
  captureScopeToggle.setAttribute("aria-expanded", "false");
  captureScopeMenu.hidden = true;
  scheduleSettingsSave();
}));
document.addEventListener("click", (event) => {
  if (!event.target.closest("#capture-scope-picker")) {
    captureScopeToggle.setAttribute("aria-expanded", "false");
    captureScopeMenu.hidden = true;
  }
});
toggleInstructionButton.addEventListener("click", () => {
  const willCollapse = !instructionCollapsed;
  setInstructionCollapsed(willCollapse);
  toggleInstructionButton.classList.remove("flash-show", "flash-hide");
  void toggleInstructionButton.offsetWidth;
  toggleInstructionButton.classList.add(willCollapse ? "flash-hide" : "flash-show");
  setTimeout(() => toggleInstructionButton.classList.remove("flash-show", "flash-hide"), 600);
  void chrome.storage.local.set({ systemInstructionCollapsed: instructionCollapsed });
});
restoreDefaultInstructionButton.addEventListener("click", () => {
  instructionInput.value = DEFAULT_SYSTEM_INSTRUCTION;
  resizeInstructionInput();
  scheduleSettingsSave();
  showButtonSuccess(restoreDefaultInstructionButton);
  status.textContent = t("restoreDefaultInstruction");
});
easterLetter.addEventListener("click", activateEasterEgg);
easterLetter.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  activateEasterEgg();
});
snowflakeTrigger.addEventListener("click", unlockWinterVibe);
winterVibeInput.addEventListener("change", () => {
  if (winterVibeInput.checked) startSnow();
  else {
    winterVibeRow.hidden = true;
    snowflakeTrigger.hidden = true;
    snowflakeRevealed = false;
    systemInstructionLabel.setAttribute("aria-expanded", "false");
    drainSnow();
  }
  void chrome.storage.local.set({ winterVibe: winterVibeInput.checked });
});
captureModeInput.addEventListener("change", () => { updateCaptureModeState(); scheduleSettingsSave(); });
modeButtons.forEach((button) => button.addEventListener("click", () => {
  captureModeInput.value = button.dataset.mode;
  updateCaptureModeState();
  scheduleSettingsSave();
}));
captureIntervalInput.addEventListener("input", scheduleSettingsSave);
positionButtons.forEach((button) => button.addEventListener("click", () => {
  answerPositionInput.value = button.dataset.position === "bottom-left" ? "bottom-left" : "bottom-right";
  updateAnswerPositionState();
  scheduleSettingsSave();
}));

async function persistSettings() {
  try {
    await chrome.storage.local.set({ apiKey: apiKeyInput.value.trim(), apiKeyHidden: hideApiKeyInput.checked, language: languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE, systemInstruction: instructionInput.value.trim() || DEFAULT_SYSTEM_INSTRUCTION, systemInstructionCollapsed: instructionCollapsed, captureScope: captureScopeInput.value === "test" ? "test" : "full", captureMode: captureModeInput.value === "automatic" ? "automatic" : "manual", captureIntervalSeconds: normalizeInterval(captureIntervalInput.value), modelMode: "fast", precisionMode: "precision", opacity: normalizeOpacity(opacityInput.value), answerPosition: answerPositionInput.value === "bottom-left" ? "bottom-left" : "bottom-right", winterVibe: winterVibeInput.checked, selfUninstallEnabled: selfUninstallEnabledInput.checked });
  } catch { status.textContent = t("saveError"); }
}
function scheduleSettingsSave() {
  clearTimeout(settingsSaveTimer);
  settingsSaveTimer = setTimeout(() => void persistSettings(), 250);
}

applyShortcutButton.addEventListener("click", () => void applyShortcut(shortcutInput.value));
applyUninstallShortcutButton.addEventListener("click", () => void applyShortcut(uninstallShortcutInput.value, "uninstall-extension", applyUninstallShortcutButton));
selfUninstallEnabledInput.addEventListener("change", scheduleSettingsSave);
shortcutInput.addEventListener("keydown", (event) => {
  const capturedShortcut = getShortcutFromEvent(event);
  if (capturedShortcut) { event.preventDefault(); shortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint"); return; }
  if (event.key === "Enter") { event.preventDefault(); void applyShortcut(shortcutInput.value); }
});
shortcutInput.addEventListener("focus", () => { isCapturingShortcut = true; status.textContent = t("shortcutHint"); });
shortcutInput.addEventListener("blur", () => { isCapturingShortcut = false; });
uninstallShortcutInput.addEventListener("keydown", (event) => {
  const capturedShortcut = getShortcutFromEvent(event);
  if (capturedShortcut) { event.preventDefault(); uninstallShortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint"); return; }
  if (event.key === "Enter") { event.preventDefault(); void applyShortcut(uninstallShortcutInput.value, "uninstall-extension", applyUninstallShortcutButton); }
});
document.addEventListener("keydown", (event) => {
  if (!isCapturingShortcut) return;
  const capturedShortcut = getShortcutFromEvent(event);
  if (!capturedShortcut) return;
  event.preventDefault(); event.stopPropagation(); shortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint");
}, true);

async function applyShortcut(value, commandName = "analyze-screen", button = applyShortcutButton) {
  const shortcut = normalizeShortcut(value);
  if (!shortcut) { status.textContent = t("shortcutFormat"); return; }
  const targetInput = commandName === "uninstall-extension" ? uninstallShortcutInput : shortcutInput;
  if (!supportsProgrammaticShortcuts) {
    await showManualShortcutRoute(shortcut, targetInput);
    return;
  }
  try {
    const result = await chrome.runtime.sendMessage({ type: "update-shortcut", commandName, shortcut });
    if (result?.code === "shortcut-unsupported") { await showManualShortcutRoute(shortcut, targetInput); return; }
    if (!result?.ok) throw new Error(result?.error || t("shortcutFormat"));
    targetInput.value = shortcut; renderShortcutNote(); showButtonSuccess(button); status.textContent = t("shortcutApplied");
  } catch (error) {
    console.error("ExamPasser shortcut update failed:", error);
    status.textContent = describeShortcutError(error);
  }
}

function describeShortcutError(error) {
  const message = String(error?.message ?? "");
  if (/establish connection|receiving end|message port closed/i.test(message)) return t("shortcutReloadNeeded");
  if (/invalid|not a valid|already in use|duplicate|conflict/i.test(message)) return t("shortcutInvalid");
  return message || t("shortcutFormat");
}

async function showManualShortcutRoute(shortcut, targetInput) {
  // The browser refuses programmatic updates, so keep the requested combination
  // selected for copying and point the user to the native shortcut settings.
  targetInput.value = shortcut;
  targetInput.focus();
  targetInput.select();
  renderShortcutNote();
  const instructions = shortcutUnsupportedMessage();
  status.textContent = instructions;
  try {
    await navigator.clipboard.writeText(shortcut);
    status.textContent = `${instructions} ${t("shortcutCopied")}`;
  } catch {
    // Copying is a convenience only; the instructions above are enough on their own.
  }
}

function detectBrowserFamily() {
  // Firefox and Zen expose the `browser` namespace (and getBrowserInfo) globally.
  if (globalThis.browser?.runtime?.getBrowserInfo) return "gecko";
  const userAgent = globalThis.navigator?.userAgent ?? "";
  return /Firefox\/|Zen\//i.test(userAgent) ? "gecko" : "chromium";
}

function shortcutUnsupportedMessage() {
  return t(detectBrowserFamily() === "gecko" ? "shortcutUnsupportedGecko" : "shortcutUnsupportedChromium");
}

function renderShortcutNote() {
  if (!shortcutNote) return;
  if (supportsProgrammaticShortcuts) { shortcutNote.hidden = true; shortcutNote.textContent = ""; return; }
  shortcutNote.textContent = shortcutUnsupportedMessage();
  shortcutNote.hidden = false;
}

async function loadSettings() {
  try {
    const settings = await chrome.storage.local.get({ apiKey: "", apiKeyHidden: false, language: DEFAULT_LANGUAGE, systemInstruction: DEFAULT_SYSTEM_INSTRUCTION, systemInstructionCollapsed: false, captureScope: "full", captureMode: "manual", captureIntervalSeconds: 60, modelMode: "fast", precisionMode: "fast", opacity: DEFAULT_OPACITY, answerPosition: "bottom-right", winterVibe: false, selfUninstallEnabled: true });
    apiKeyInput.value = typeof settings.apiKey === "string" ? settings.apiKey : "";
    hideApiKeyInput.checked = settings.apiKeyHidden === true;
    apiKeyInput.type = hideApiKeyInput.checked ? "password" : "text";
    languageInput.value = settings.language === "en" || settings.language === "ru" ? settings.language : DEFAULT_LANGUAGE; applyLanguage(languageInput.value);
    instructionInput.value = typeof settings.systemInstruction === "string" ? settings.systemInstruction : DEFAULT_SYSTEM_INSTRUCTION;
    setInstructionCollapsed(settings.systemInstructionCollapsed === true, false, false);
    resizeInstructionInput();
    setCaptureScope(settings.captureScope === "test" ? "test" : "full", false);
    captureModeInput.value = settings.captureMode === "automatic" ? "automatic" : "manual";
    const savedInterval = (settings.captureIntervalSeconds ?? (Number(settings.captureIntervalMinutes) * 60)) || 60;
    captureIntervalInput.value = String(normalizeInterval(savedInterval)); updateCaptureModeState();
    opacityInput.value = String(normalizeOpacity(settings.opacity)); opacityValue.textContent = Number(opacityInput.value).toFixed(2); updateOpacitySliderStyle(); updateOpacityPreview();
    answerPositionInput.value = settings.answerPosition === "bottom-left" ? "bottom-left" : "bottom-right";
    updateAnswerPositionState();
    winterVibeInput.checked = settings.winterVibe === true;
    selfUninstallEnabledInput.checked = settings.selfUninstallEnabled !== false;
    renderSnow();
  } catch { status.textContent = t("loadError"); }
}

async function loadRequestUsage() {
  try {
    const today = getPacificDateKey();
    const usage = await chrome.storage.local.get({ dailyRequestDate: today, dailyRequestCount: 0 });
    const used = usage.dailyRequestDate === today ? Math.min(DAILY_REQUEST_LIMIT, Math.max(0, Number(usage.dailyRequestCount) || 0)) : 0;
    requestUsage.textContent = t("requestUsage").replace("{used}", String(used)).replace("{remaining}", String(Math.max(0, DAILY_REQUEST_LIMIT - used)));
  } catch {
    requestUsage.textContent = t("requestUsage").replace("{used}", "?").replace("{remaining}", "?");
  }
}

function getPacificDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const values = Object.fromEntries(parts.filter(({ type }) => type !== "literal").map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

async function loadShortcut() {
  try {
    const commands = await commandsApi.getAll();
    const command = commands.find(({ name }) => name === "analyze-screen");
    const uninstallCommand = commands.find(({ name }) => name === "uninstall-extension");
    // Unassigned commands stay empty so the localized placeholder shows the example.
    shortcutInput.value = command?.shortcut || "";
    uninstallShortcutInput.value = uninstallCommand?.shortcut || "";
  } catch { shortcutInput.value = "Alt+Q"; }
}

function applyLanguage(language) {
  const selectedLanguage = TRANSLATIONS[language] ? language : DEFAULT_LANGUAGE;
  languageInput.value = selectedLanguage; document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => { const value = TRANSLATIONS[selectedLanguage][element.dataset.i18n]; if (value) element.textContent = value; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { const value = TRANSLATIONS[selectedLanguage][element.dataset.i18nPlaceholder]; if (value) element.placeholder = value; });
  snowflakeTrigger.title = TRANSLATIONS[selectedLanguage].snowflakeHint;
  snowflakeTrigger.setAttribute("aria-label", TRANSLATIONS[selectedLanguage].snowflakeHint);
  updateInstructionLabelText();
  updateInstructionToggleText();
  updateCaptureScopePicker();
  renderShortcutNote();
  setRandomAnswerLetter();
}

function updateInstructionLabelText() {
  const text = t("systemInstruction");
  if (!systemInstructionLabelText || !easterLetter || !text) return;
  easterLetter.textContent = text.charAt(0);
  systemInstructionLabelText.textContent = text.slice(1);
}

function t(key) { const language = languageInput?.value === "en" ? "en" : languageInput?.value === "ru" ? "ru" : DEFAULT_LANGUAGE; return TRANSLATIONS[language][key] || TRANSLATIONS[DEFAULT_LANGUAGE][key] || key; }
function showButtonSuccess(button) {
  const previousTimer = buttonFeedbackTimers.get(button);
  if (previousTimer) clearTimeout(previousTimer);
  button.classList.remove("pressed");
  button.classList.add("success");
  const timer = setTimeout(() => {
    button.classList.remove("success");
    buttonFeedbackTimers.delete(button);
  }, 1400);
  buttonFeedbackTimers.set(button, timer);
}
function updateCaptureModeState() {
  const isAutomatic = captureModeInput.value === "automatic";
  modeSwitch.classList.toggle("automatic", isAutomatic);
  captureIntervalInput.disabled = !isAutomatic;
  intervalField.classList.toggle("hidden", !isAutomatic);
  modeButtons.forEach((button) => button.classList.toggle("active", button.dataset.mode === captureModeInput.value));
}

function updateAnswerPositionState() {
  const isLeft = answerPositionInput.value === "bottom-left";
  answerPositionSwitch.classList.toggle("left", isLeft);
  positionButtons.forEach((button) => button.classList.toggle("active", (button.dataset.position === "bottom-left") === isLeft));
}
function setCaptureScope(value, persist = false) {
  captureScopeInput.value = value === "test" ? "test" : "full";
  updateCaptureScopePicker();
  if (persist) void chrome.storage.local.set({ captureScope: captureScopeInput.value });
}
function updateCaptureScopePicker() {
  if (!captureScopeValue) return;
  const isTest = captureScopeInput.value === "test";
  captureScopeValue.textContent = t(isTest ? "testOnly" : "fullViewport");
  captureScopeOptions.forEach((option) => {
    option.classList.toggle("selected", option.dataset.value === captureScopeInput.value);
    option.setAttribute("aria-selected", String(option.dataset.value === captureScopeInput.value));
  });
}
function setInstructionCollapsed(collapsed, resize = true, animate = true) {
  instructionCollapsed = collapsed === true;
  instructionInput.hidden = instructionCollapsed;
  restoreDefaultInstructionButton.hidden = instructionCollapsed;
  toggleInstructionButton.setAttribute("aria-expanded", String(!instructionCollapsed));
  updateInstructionToggleText();
  if (animate) {
  if (animate) {
    systemInstructionLabel.classList.remove("label-animate");
    void systemInstructionLabel.offsetWidth;
    systemInstructionLabel.classList.add("label-animate");
    setTimeout(() => systemInstructionLabel.classList.remove("label-animate"), 350);
  }
  }
  if (resize && !instructionCollapsed) resizeInstructionInput();
}
function updateInstructionToggleText() {
  if (!toggleInstructionButton) return;
  toggleInstructionButton.textContent = t(instructionCollapsed ? "showInstruction" : "hideInstruction");
}
function resizeInstructionInput() {
  instructionInput.style.height = "auto";
  instructionInput.style.height = `${instructionInput.scrollHeight}px`;
}
function normalizeInterval(value) { const number = Number(value); if (!Number.isFinite(number)) return 60; return Math.min(86400, Math.max(20, Math.round(number))); }

function normalizeShortcut(value) {
  const parts = String(value).split("+").map((part) => part.trim()).filter(Boolean); if (parts.length === 0 || parts.length > 3) return "";
  const key = parts.at(-1).toUpperCase();
  const modifiers = parts.slice(0, -1).map((part) => { const normalized = part.toLowerCase(); return normalized === "ctrl" ? "Ctrl" : normalized === "alt" ? "Alt" : normalized === "shift" ? "Shift" : ""; });
  if (modifiers.some((modifier) => !modifier || modifiers.indexOf(modifier) !== modifiers.lastIndexOf(modifier))) return "";
  const allowedKey = /^[A-Z0-9]$/.test(key) || /^(F[1-9]|F1[0-9]|Home|End|PageUp|PageDown|Space|Insert|Delete|Up|Down|Left|Right|Comma|Period)$/.test(key);
  if (!allowedKey) return "";
  if (modifiers.length === 0) return /^F(?:[1-9]|1[0-9])$/.test(key) ? key : "";
  if (!modifiers.includes("Ctrl") && !modifiers.includes("Alt")) return "";
  return [...modifiers, key].join("+");
}

function getShortcutFromEvent(event) {
  const modifiers = []; if (event.ctrlKey) modifiers.push("Ctrl"); if (event.altKey) modifiers.push("Alt"); if (event.shiftKey) modifiers.push("Shift");
  const keyMap = { " ": "Space", ",": "Comma", ".": "Period", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right" };
  const key = keyMap[event.key] || (event.key.length === 1 ? event.key.toUpperCase() : event.key);
  const isValidKey = /^[A-Z0-9]$/.test(key) || /^(F[1-9]|F1[0-9]|Home|End|PageUp|PageDown|Space|Insert|Delete|Up|Down|Left|Right|Comma|Period)$/.test(key);
  if (!isValidKey || (!modifiers.includes("Ctrl") && !modifiers.includes("Alt"))) return "";
  return [...modifiers, key].join("+");
}

function normalizeOpacity(value) { const number = Number(value); if (!Number.isFinite(number)) return DEFAULT_OPACITY; return Math.min(1, Math.max(0.1, Math.round(number / 0.05) * 0.05)); }

function updateOpacitySliderStyle() {
  const min = Number(opacityInput.min) || 0.1;
  const max = Number(opacityInput.max) || 1;
  const value = Number(opacityInput.value);
  const progress = Number.isFinite(value) ? ((value - min) / (max - min)) * 100 : 45;
  const normalizedProgress = Math.min(100, Math.max(0, progress));
  const progressValue = `${normalizedProgress}%`;
  const thumbWidth = 6;
  const rangeWidth = opacityInput.clientWidth || opacityShell.clientWidth;
  const thumbPosition = thumbWidth / 2 + (normalizedProgress / 100) * Math.max(0, rangeWidth - thumbWidth);
  opacityInput.style.setProperty("--range-progress", progressValue);
  opacityShell.style.setProperty("--range-progress", progressValue);
  opacityShell.style.setProperty("--range-thumb-position", `${thumbPosition}px`);
}

function setRandomAnswerLetter() {
  const current = rangeAnswerLetter.textContent;
  const language = languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE;
  const rareEasterEgg = rareEasterEggByLanguage[language];
  const isRareEasterEgg = Boolean(rareEasterEgg) && Math.random() < 1 / 500;
  rangeAnswerLetter.classList.toggle("word-event", isRareEasterEgg);
  rangeGlint.classList.toggle("word-event", isRareEasterEgg);
  if (isRareEasterEgg) {
    rangeAnswerLetter.textContent = rareEasterEgg;
    return;
  }
  const answerLabels = answerLabelsByLanguage[language] || answerLabelsByLanguage.uk;
  const choices = answerLabels.filter((label) => label !== current);
  rangeAnswerLetter.textContent = choices[Math.floor(Math.random() * choices.length)];
}

function updateOpacityPreview() {
  opacityPreview.style.opacity = String(normalizeOpacity(opacityInput.value));
}

function activateEasterEgg() {
  revealSnowflake();
  easterNotice.classList.remove("active");
  void easterNotice.offsetWidth;
  easterNotice.textContent = t("easterActivated");
  easterNotice.classList.add("active");
  setTimeout(() => easterNotice.classList.remove("active"), 3000);
}

function revealSnowflake() {
  if (!snowflakeTrigger.hidden) return;
  Object.assign(snowflakeTrigger.style, SNOWFLAKE_POSITION);
  snowflakeRevealed = true;
  snowflakeTrigger.hidden = false;
  systemInstructionLabel.setAttribute("aria-expanded", "true");
}

function unlockWinterVibe() {
  winterVibeRow.hidden = false;
  snowflakeTrigger.hidden = true;
  snowflakeRevealed = false;
  winterVibeInput.checked = true;
  startSnow();
  void chrome.storage.local.set({ winterVibe: true });
  winterVibeInput.focus();
}

function renderSnow() {
  if (winterVibeInput.checked) startSnow();
  else drainSnow();
}

function startSnow() {
  const wasDraining = snowLayer.classList.contains("draining") || snowLayer.classList.contains("fading");
  const existingSnowflakes = snowLayer.querySelectorAll(".snowflake");
  clearSnowTimers();
  snowLayer.classList.remove("draining", "fading");
  snowLayer.classList.add("active");
  if (existingSnowflakes.length && wasDraining) {
    appendSnowflakes(12);
    return;
  }
  if (existingSnowflakes.length) return;
  snowLayer.replaceChildren();
  const bank = document.createElement("div");
  bank.className = "snow-bank";
  snowLayer.append(bank);
  appendSnowflakes(26);
}

function appendSnowflakes(count) {
  const fragment = document.createDocumentFragment();
  const snowDuration = 8.5;
  for (let index = 0; index < count; index += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = index % 5 === 0 ? "✦" : "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.setProperty("--snow-drift", `${Math.round(Math.random() * 70 - 35)}px`);
    flake.style.setProperty("--snow-duration", `${snowDuration}s`);
    flake.style.setProperty("--snow-delay", `${(index / count) * snowDuration}s`);
    flake.style.fontSize = `${8 + Math.random() * 8}px`;
    fragment.append(flake);
  }
  snowLayer.append(fragment);
}

function drainSnow() {
  clearSnowTimers();
  if (!snowLayer.childElementCount) {
    snowLayer.classList.remove("active", "draining", "fading");
    return;
  }
  snowLayer.classList.remove("active");
  snowLayer.classList.add("draining");
  drainExistingSnowflakes();
  snowDrainTimer = setTimeout(() => {
    snowLayer.classList.add("fading");
    snowDrainTimer = 0;
    snowCleanupTimer = setTimeout(() => {
      snowLayer.replaceChildren();
      snowLayer.classList.remove("draining", "fading");
      snowCleanupTimer = 0;
    }, 6000);
  }, 15000);
}

function drainExistingSnowflakes() {
  const layerRect = snowLayer.getBoundingClientRect();
  snowLayer.querySelectorAll(".snowflake").forEach((flake) => {
    const rect = flake.getBoundingClientRect();
    const left = rect.left - layerRect.left;
    const top = rect.top - layerRect.top;
    const endTop = Math.max(top, layerRect.height - rect.height + 4);
    const endLeft = left + (Math.random() * 48 - 24);
    const duration = Math.max(900, Math.min(5000, 1200 + (endTop - top) * 8));

    flake.getAnimations().forEach((animation) => animation.cancel());
    flake.style.animation = "none";
    flake.style.left = `${left}px`;
    flake.style.top = `${top}px`;
    flake.style.transform = "none";
    flake.animate(
      [
        { left: `${left}px`, top: `${top}px`, transform: "rotate(0deg)" },
        { left: `${endLeft}px`, top: `${endTop}px`, transform: "rotate(360deg)" }
      ],
      { duration, easing: "ease-in", fill: "forwards" }
    );
  });
}

function clearSnowTimers() {
  if (snowDrainTimer) clearTimeout(snowDrainTimer);
  if (snowCleanupTimer) clearTimeout(snowCleanupTimer);
  snowDrainTimer = 0;
  snowCleanupTimer = 0;
}
