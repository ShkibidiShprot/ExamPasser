# ExamPasser

> Мінімалістичне кросбраузерне розширення для аналізу видимої частини екрана за допомогою Gemini API.

ExamPasser робить скриншот поточної вкладки вручну або за розкладом, надсилає його до Gemini та показує компактну відповідь у правому нижньому куті сторінки.

**Мови:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Можливості

- Manifest V3.
- Підтримка Chrome, Opera/Opera GX, Firefox і Zen Browser.
- Аналіз видимої області вкладки.
- Ручний режим за гарячою клавішею.
- Автоматичний режим з інтервалом від 20 секунд.
- Компактний оверлей із закритим Shadow DOM.
- Українська, російська та англійська мови інтерфейсу.
- Швидка модель `gemini-3.5-flash-lite`.
- Налаштування прозорості відповіді.
- API-ключ і налаштування зберігаються локально.

## Отримання API-ключа

1. Відкрий [Google AI Studio](https://aistudio.google.com/apikey).
2. Увійди у Google-акаунт.
3. Натисни **Create API key**.
4. Скопіюй ключ і встав його в ExamPasser.
5. Натисни **Зберегти налаштування**.

Не публікуй і не передавай API-ключ. Кожен користувач має використовувати власний ключ.

## Встановлення у Chrome або Opera GX

Готові архіви можна завантажити зі сторінки [Releases](https://github.com/ashleygraveslover/ExamPasser/releases):

- `ExamPasser-Chrome.zip` — для Chrome;
- `ExamPasser-Opera.zip` — для Opera GX.

Для встановлення розпакованої версії:

1. Завантаж або клонуй цей репозиторій.
2. Скопіюй `manifest.chrome.json` у нову папку як `manifest.json` для Chrome або `manifest.opera.json` як `manifest.json` для Opera GX.
3. Відкрий `chrome://extensions` у Chrome або `opera://extensions` в Opera GX.
4. Увімкни **Developer mode**.
5. Натисни **Load unpacked** і вибери підготовлену папку.
6. Закріпи ExamPasser на панелі браузера.

Не переміщуй і не видаляй вибрану папку.

## Встановлення у Firefox або Zen Browser

Завантаж `File for quick download FireFox.xpi` зі сторінки [Releases](https://github.com/ashleygraveslover/ExamPasser/releases). Файл уже підписаний Mozilla і встановлюється без повторної перевірки. `ExamPasser-Firefox.zip` призначений для розроблення.

1. Відкрий `about:addons`.
2. Натисни шестерню → **Install Add-on From File**.
3. Вибери `File for quick download FireFox.xpi`.

## Керування

- Стандартна команда: `Alt+Q`.
- Альтернативна команда: `Alt+Shift+Q`.
- Видалення розширення: `Alt+Shift+K` без додаткового підтвердження.
- У Firefox власну гарячу клавішу можна застосувати прямо в меню розширення.
- Chrome, Opera та інші Chromium-браузери не дозволяють розширенням змінювати гарячі клавіші програмно. Натисніть **Перейти до налаштувань** у попапі або відкрийте `chrome://extensions/shortcuts` (`opera://extensions/shortcuts` в Opera) і призначте клавішу для ExamPasser там.
- Ручний режим запускає аналіз за гарячою клавішею.
- Автоматичний режим запускає аналіз через вибраний інтервал.

## Структура проєкту

- `manifest.json` — основний manifest для Chrome.
- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `_locales/` — англійські, українські та російські рядки для власних сторінок браузера (опис розширення й назви гарячих клавіш); мова відповідає мові інтерфейсу браузера.
- `background.js` — фонова логіка, скриншоти, розклад і запити до Gemini.
- `content.js` — ізольований оверлей відповіді.
- `popup.html` — інтерфейс налаштувань.
- `popup.js` — логіка налаштувань, локалізація та збереження даних.
- `icon.svg` і `icon-*.png` — іконки розширення.
- `ExamPasser-Firefox-signed.xpi` — підписаний пакет Firefox для швидкого встановлення.

## Історія змін

Див. [CHANGELOG.md](CHANGELOG.md).

## Приватність

Скриншот надсилається до Google Gemini API лише після запуску аналізу. Власного сервера ExamPasser не має. API-ключ та інші налаштування зберігаються в локальному сховищі браузера.

## Ліцензія

ExamPasser поширюється за [ExamPasser Personal Use License](LICENSE.md).

Особисте некомерційне використання незміненого розширення дозволено. Копіювання, зміна, розповсюдження, продаж або публікація розширення потребують попереднього письмового дозволу правовласника.
