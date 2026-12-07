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

## 3. Опублікувати на Cloudflare Pages

1. https://dash.cloudflare.com → **Build → Compute → Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Підключіть GitHub і виберіть репозиторій `portfolio`.
3. Project name: `oleksii-kalinin` → адреса буде `https://oleksii-kalinin.pages.dev/`.
4. Framework preset: **Vite**, Build command: `npm run build`, Build output directory: `dist`.
5. **Save and Deploy**. Кожен новий коміт (зокрема з адмінки) Cloudflare публікує сам.

## 4. (Необов'язково) GitHub Pages замість Cloudflare

Файл автопублікації для GitHub Pages не входить у проєкт, щоб не заважати Cloudflare. Якщо колись захочете GitHub Pages — попросіть його окремо.

## 5. Увійти в адмінку

1. Створіть токен: GitHub → аватар → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories** → `portfolio`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Expiration: наприклад, 1 рік
2. Відкрийте `https://oleksii-kalinin.pages.dev/admin/`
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
