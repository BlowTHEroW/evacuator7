# Continuity — Evacuator7 / spasminsk

Контекст для следующего чата. Не перечитывать весь репозиторий с нуля.

## Продукт
- Сайт эвакуатора: публичный домен **https://evakuator7.by**
- Локальная папка проекта: `spasminsk` (историческое имя)
- Стек сайта: Vite + React + React Router + Tailwind
- Админ API: Express в папке `admin/` (локально), JSON в `admin/data/`

## Git
- Remote: `https://github.com/BlowTHEroW/evacuator7.git` (аккаунт **BlowTHEroW**)
- Старый `lowtheroow` — suspended, не использовать
- Ветка: `main`
- PAT в чат/репо не класть; `gh` в `~/.local/bin/gh` или Source Control
- `photo/` в `.gitignore`; в проде/репо — копии в `public/images/`

## Хостинг (прод, актуально Dec 2026)

### FTP / сайт
- FTP: хост `87.232.64.170`, пользователь `cursor` (**пароль не хранить в репо**)
- Корень сайта: `/www/evakuator7.by` (= `~/www/evakuator7.by` в Shell)
- Старый WordPress: `/www/spasminsk.by` (не основной)
- Shell user: `h182474@vh170`
- **Нет** Setup Node.js App в cPanel — Node через **nvm** в `$HOME`

### Фронт
- Билд: `VITE_ADMIN_API=https://evakuator7.by` (в корневом `.env`) → `npm run build` → залить **содержимое** `dist/`
- Не затирать `.htaccess` с proxy на API
- Не заливать `dist/admin` поверх бэка; папки API на проде нет под именем `admin`

### Бэкенд API на проде
- Код на сервере: **`~/www/evakuator7.by/_api`** (переименовано с `admin`, чтобы UI `/admin` не был 403)
- Локально в репо по-прежнему папка `admin/`
- Node/npm: nvm (`export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"`), Node 20
- `dotenv` в **dependencies** (не только dev) — иначе `npm install --omit=dev` ломает старт
- Процесс: порт **3001**, обычно `nohup npm start > ~/evacuator-api.log 2>&1 &`
- Публичный доступ: **Apache/LiteSpeed proxy** в корневом `.htaccess`:
  ```
  RewriteRule ^api/(.*)$ http://127.0.0.1:3001/api/$1 [P,L]
  RewriteRule ^uploads/(.*)$ http://127.0.0.1:3001/uploads/$1 [P,L]
  ```
  (те же правила в `public/.htaccess`, чтобы не потерять при билде)
- Health: `https://evakuator7.by/api/health` → `{"status":"ok"}`
- CORS в `_api/.env`: `ALLOWED_ORIGINS=https://evakuator7.by`
- Админка UI: `https://evakuator7.by/admin` (React SPA; подсказку логин/пароль на форме убрали)
- Ubuntu VPS `93.125.8.218` — SSH :22 timeout, **не используем** пока не откроют порт

### Перезапуск API (Shell)
```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"
cd ~/www/evakuator7.by/_api
pkill -f "node src/index.js"
nohup npm start > ~/evacuator-api.log 2>&1 &
curl -s https://evakuator7.by/api/health
```

## Запуск локально
```bash
npm run dev          # сайт
cd admin && npm run dev   # API
```
- Сайт: http://127.0.0.1:5173
- Админка UI: http://127.0.0.1:5173/admin
- API: http://localhost:3001
- Логин/пароль: см. `admin/.env` (на форме логина подсказок нет)

## Секреты / env
- Корневой `.env` (не коммитить): `VITE_ADMIN_API=https://evakuator7.by` (прод) или `http://localhost:3001` (лок)
- `VITE_TG_BOT_TOKEN`, `VITE_TG_CHAT_ID`
- `admin/.env` / прод `_api/.env`: PORT, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, ALLOWED_ORIGINS
- **Сменить** дефолтный пароль/JWT на проде (светились в переписке)

## SEO (пакет Dec 2026 — на проде)
- Title/description: «от 60 BYN», «подача от 15 мин»
- NAP: `src/data/siteConfig.js` — УНП `391721774`, email `spasminsk@gmail.com`, Instagram `spasminsk.by`, адрес Могилевская 4
- Мессенджеры, районы Минска, автопомощь, schema Offer/ContactPoint/sameAs
- Canonical `https://evakuator7.by`

## Админка (код)
### Backend `admin/`
- JSON store, JWT auth, services/regions/pricing/articles/requests/pages/dashboard/uploads
- Seed: `cd admin && npm run seed`

### Frontend `/admin/*`
- dashboard, services, regions, pricing, articles, rus (РФ–РБ), requests
- TipTap: `HtmlEditor.jsx`
- `adminApi.js`: base = `VITE_ADMIN_API`, пути `/api/...`

### Синхронизация сайт ↔ API
- цены, статьи, услуги, регионы, РФ–РБ — API + static fallback
- SEO `resolveSeo` пока из статики

## Фото
- `photo/` gitignored; в `public/images/`: fleet, articles, regions, services
- На карточках услуг фото пока **не** показываем (не соответствуют услугам)

## Что делать дальше
1. Сменить ADMIN_PASSWORD + JWT_SECRET на проде
2. Сверить NAP/УНП с Google/Яндекс.Картами
3. Переотправить sitemap в GSC / Яндекс.Вебмастер
4. Фото под каждую услугу → вернуть на карточки
5. Реальные отзывы (Google/Яндекс)
6. При деплое фронта: не затирать proxy-`.htaccess`, не трогать `_api/`

## Полезные пути
```
src/App.jsx
src/pages/admin/Login.jsx
src/data/siteConfig.js
src/lib/adminApi.js
public/.htaccess          # proxy api/ + SPA
admin/                    # локальный бэк (= прод _api)
CONTINUITY.md
```

## Деплой фронта
```bash
# .env: VITE_ADMIN_API=https://evakuator7.by
npm run build
# FTP: содержимое dist/ → /www/evakuator7.by
# не заливать поверх _api/; сохранить .htaccess с RewriteRule api/
```

Обновляйте этот файл коротко после крупных изменений.
