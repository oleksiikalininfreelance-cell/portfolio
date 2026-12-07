# n8n Portfolio — сайт-візитка з адмінкою

React (Vite) + Sveltia CMS + GitHub Pages. Без сервера і безкоштовно.

- **Сайт:** одна сторінка: хто ви, послуги, 8 кейсів (клік відкриває деталі), як працюєте, контакти.
- **Адмінка:** `/admin` на тому ж сайті. Там редагуються кейси, тексти й контакти, завантажуються картинки.
- **Публікація:** кожне збереження в адмінці — це коміт у GitHub. GitHub Actions за 1–2 хвилини перезбирає й оновлює сайт.

---

## 1. Репозиторій на GitHub

Репозиторій: `oleksiikalininfreelance-cell/portfolio` (Public). Ця назва вже вписана в `public/admin/config.yml`.
Якщо назвете інакше — змініть рядок `repo:` у цьому файлі.

## 2. Завантажити файли

У репозиторії: **Add file → Upload files** (або «uploading an existing file») → перетягніть **вміст** папки `n8n-portfolio` → **Commit changes**.

## 3. Опублікувати на Cloudflare (Workers)

У проєкті є файл `wrangler.jsonc`: він каже Cloudflare публікувати папку `dist` як сайт.

1. https://dash.cloudflare.com → **Compute → Workers & Pages** → **Create application** → **From Git repository** → **Continue with GitHub**.
2. Виберіть репозиторій `portfolio`.
3. Project name: `portfolio` (має збігатися з `"name"` у `wrangler.jsonc`).
4. Build command: `npm run build`, Deploy command: `npx wrangler deploy`.
5. **Deploy**. Адреса: `https://portfolio.<ваш-піддомен>.workers.dev/`. Кожен новий коміт (зокрема з адмінки) Cloudflare публікує сам.

## 4. (Необов'язково) GitHub Pages замість Cloudflare

Файл автопублікації для GitHub Pages не входить у проєкт, щоб не заважати Cloudflare. Якщо колись захочете GitHub Pages — попросіть його окремо.

## 5. Увійти в адмінку

1. Створіть токен: GitHub → аватар → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories** → `portfolio`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Expiration: наприклад, 1 рік
2. Відкрийте `https://portfolio.<ваш-піддомен>.workers.dev/admin/`
3. **Sign In with Token** → вставте токен.

Токен зберігається лише у вашому браузері. Нікому його не передавайте і не вставляйте в код. Якщо загубили — видаліть на GitHub і створіть новий.

## 6. Контакти

Поля для контактів уже є, вони просто порожні, тому на сайті поки не показуються. Заповнити можна двома способами.

**В адмінці:** Content → Site settings → поля Upwork, Email, Telegram, LinkedIn, Instagram → Save.

**Або прямо у файлі** `src/content/site.json` (до завантаження на GitHub):

```json
"upwork": "https://www.upwork.com/freelancers/~ВАШ_ID",
"email": "you@example.com",
"linkedin": "https://www.linkedin.com/in/ВАШ_ПРОФІЛЬ",
"telegram": "@ваш_нік",
"instagram": "@ваш_нік",
```

- Telegram та Instagram можна писати як `@нік` або повним посиланням: сайт сам зробить із них посилання.
- Порожнє поле (`""`) на сайті не показується.
- Коли вказано Upwork, у шапці сайту з'являється кнопка «Hire me on Upwork».

## 7. Як користуватися адмінкою

- **Content → Site settings:** ім'я, заголовок, тексти, **контакти** (Upwork, email, Telegram, LinkedIn, Instagram). Порожні контакти на сайті не показуються.
- **Content → Portfolio cases:** список кейсів. Можна додати, змінити, перетягнути порядок, завантажити обкладинку і додаткові скриншоти.
- Обкладинки для нових кейсів робіть генератором «Cover maker.html» з попереднього архіву.
- Після **Save** зачекайте 1–2 хвилини і оновіть сайт.

## Локальний запуск (необов'язково)

Потрібен Node.js 20+.

```bash
npm install
npm run dev
```

## Де що лежить

| Файл | Що в ньому |
| --- | --- |
| `src/content/site.json` | Тексти сайту й контакти (редагує адмінка) |
| `src/content/cases.json` | Кейси портфоліо (редагує адмінка) |
| `public/uploads/` | Картинки |
| `public/admin/config.yml` | Налаштування адмінки |
| `src/App.jsx`, `src/styles.css` | Вигляд сайту |

---

## SEO та аналітика

Під час збірки (`npm run build`) сайт:
- вшиває весь текст сторінки прямо в HTML (так Google і соцмережі бачать його без JavaScript);
- додає title, description, keywords, canonical, Open Graph і Twitter-картку (прев'ю посилання — `public/og-image.png`);
- додає структуровані дані JSON-LD (Person + послуги + кейси);
- створює `sitemap.xml` і `robots.txt` (адмінку закрито від індексації).

Усе налаштовується в адмінці: **Content → Site settings → SEO & analytics**.

### Google Analytics 4
1. https://analytics.google.com → Admin → **Create property** → Web → адреса сайту.
2. Скопіюйте **Measurement ID** (`G-XXXXXXX`).
3. В адмінці вставте його в поле **Google Analytics ID** → Save.

### Cloudflare Web Analytics (без cookies)
1. Cloudflare → **Analytics & Logs → Web Analytics** → **Add a site** → вкажіть адресу сайту.
2. Cloudflare покаже JS-сніпет. Скопіюйте з нього лише значення `token` (довгий рядок у лапках).
3. В адмінці вставте його в поле **Cloudflare Web Analytics token** → Save.

### Google Search Console
1. https://search.google.com/search-console → **Add property** → **URL prefix** → адреса сайту.
2. Спосіб підтвердження: **Google Analytics** (якщо GA вже підключено) — найпростіше.
3. Після підтвердження: **Sitemaps** → введіть `sitemap.xml` → Submit.

### Якщо зміните адресу сайту
Оновіть поле **Site address** в SEO & analytics, інакше canonical, sitemap і прев'ю посилань вказуватимуть на стару адресу.
