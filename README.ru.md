# ExamPasser

> Минималистичное кроссбраузерное расширение для анализа видимой части экрана с помощью Gemini API.

ExamPasser делает скриншот текущей вкладки вручную или по расписанию, отправляет его в Gemini и показывает компактный ответ в правом нижнем углу страницы.

**Языки:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Возможности

- Manifest V3.
- Поддержка Chrome, Opera/Opera GX, Firefox и Zen Browser.
- Анализ видимой области вкладки.
- Ручной режим по горячей клавише.
- Автоматический режим с интервалом от 20 секунд.
- Компактный оверлей с закрытым Shadow DOM.
- Украинский, русский и английский интерфейс.
- Быстрая модель `gemini-3.5-flash-lite`.
- Настройка прозрачности ответа.
- API-ключ и настройки хранятся локально.

## Как получить API-ключ

1. Открой [Google AI Studio](https://aistudio.google.com/apikey).
2. Войди в Google-аккаунт.
3. Нажми **Create API key**.
4. Скопируй ключ и вставь его в ExamPasser.
5. Нажми **Сохранить настройки**.

Не публикуй и не передавай API-ключ. Каждый пользователь должен использовать собственный ключ.

## Установка в Chrome или Opera GX

Готовые архивы можно скачать на странице [Releases](https://github.com/ashleygraveslover/ExamPasser/releases):

- `ExamPasser-Chrome.zip` — для Chrome;
- `ExamPasser-Opera.zip` — для Opera GX.

Для установки распакованной версии:

1. Скачай или клонируй этот репозиторий.
2. Скопируй `manifest.chrome.json` в новую папку как `manifest.json` для Chrome или `manifest.opera.json` как `manifest.json` для Opera GX.
3. Открой `chrome://extensions` в Chrome или `opera://extensions` в Opera GX.
4. Включи **Developer mode**.
5. Нажми **Load unpacked** и выбери подготовленную папку.
6. Закрепи ExamPasser на панели браузера.

Не перемещай и не удаляй выбранную папку.

## Установка в Firefox или Zen Browser

Скачай `File for quick download FireFox.xpi` со страницы [Releases](https://github.com/ashleygraveslover/ExamPasser/releases). Файл уже подписан Mozilla и устанавливается без повторной проверки. `ExamPasser-Firefox.zip` предназначен для разработки.

1. Открой `about:addons`.
2. Нажми шестерёнку → **Install Add-on From File**.
3. Выбери `File for quick download FireFox.xpi`.

## Управление

- Стандартная команда: `Alt+Q`.
- Альтернативная команда: `Alt+Shift+Q`.
- Удаление расширения: `Alt+Shift+K` без дополнительного подтверждения.
- В Firefox горячую клавишу можно применить прямо в меню расширения.
- Chrome, Opera и другие Chromium-браузеры не позволяют расширениям менять горячие клавиши программно. Нажмите **Перейти в настройки** в попапе или откройте `chrome://extensions/shortcuts` (`opera://extensions/shortcuts` в Opera) и назначьте клавишу для ExamPasser там.
- Ручной режим запускает анализ по горячей клавише.
- Автоматический режим запускает анализ через выбранный интервал.

## Структура проекта

- `manifest.json` — основной manifest для Chrome.
- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `_locales/` — английские, украинские и русские строки для собственных страниц браузера (описание расширения и названия горячих клавиш); язык соответствует языку интерфейса браузера.
- `background.js` — фоновая логика, скриншоты, расписание и запросы к Gemini.
- `content.js` — изолированный оверлей ответа.
- `popup.html` — интерфейс настроек.
- `popup.js` — логика настроек, локализация и сохранение данных.
- `icon.svg` и `icon-*.png` — иконки расширения.
- `ExamPasser-Firefox-signed.xpi` — подписанный пакет Firefox для быстрой установки.

## История изменений

См. [CHANGELOG.md](CHANGELOG.md).

## Приватность

Скриншот отправляется в Google Gemini API только после запуска анализа. Собственного сервера у ExamPasser нет. API-ключ и остальные настройки хранятся в локальном хранилище браузера.

## Лицензия

ExamPasser распространяется по [ExamPasser Personal Use License](LICENSE.md).

Личное некоммерческое использование неизменённого расширения разрешено. Копирование, изменение, распространение, продажа или публикация расширения требуют предварительного письменного разрешения правообладателя.
