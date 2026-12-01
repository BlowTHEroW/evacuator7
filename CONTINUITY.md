# Continuity — Evacuator7 / spasminsk

Контекст для следующего чата. Не перечитывать весь репозиторий с нуля.

## Продукт
- Сайт эвакуатора: публичный домен **https://evakuator7.by**
- Локальная папка проекта: `spasminsk` (историческое имя)
- Стек сайта: Vite + React + React Router + Tailwind
- Админ API: Express в папке `admin/`, JSON-файлы в `admin/data/`

## Важно про git / хостинг
- GitHub-аккаунт `lowtheroow` **suspended** → `git fetch/push` на origin не работает
- На хостинге (cPanel/FTP) лежит только **production build**, исходников нет
- FTP пользователь `cursor` создавался для выгрузки; пароль не хранить в репо
- Сайт на хосте: `/www/evakuator7.by`
- Старый WordPress: `/www/spasminsk.by` (не основной сайт)

## Запуск локально
```bash
# сайт
npm run dev

# админ API
cd admin && npm run dev
```
- Сайт: http://localhost:5173
- Админка UI: http://localhost:5173/admin
- API: http://localhost:3001
- Логин админки: `admin@evacuator7.by` / `Admin@123` (см. `admin/.env`)

## Секреты / env
- Корневой `.env` (не коммитить): `VITE_ADMIN_API`, `VITE_TG_BOT_TOKEN`, `VITE_TG_CHAT_ID`
- Пример: `.env.example`
- `admin/.env`: PORT, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, ALLOWED_ORIGINS
- Telegram-токен раньше был захардкожен в `Request.jsx` — вынесен в env

## SEO (уже сделано и залито на evakuator7.by)
- Убран `noindex`
- Canonical/domain = `https://evakuator7.by` (не spasminsk.by)
- Исправлен битый sitemap (были 404-URL вроде `evakuaciya-gruzovika`, `minskij-rajon`)
- Добавлены 301 редиректы в `.htaccess`
- FAQ на главной, schema, robots, yandex verify file
- После деплоя: переотправить sitemap в GSC и Яндекс.Вебмастер

Ключевые SEO-файлы:
- `src/components/Seo.jsx`
- `src/data/resolveSeo.js`
- `src/data/schema.js`
- `src/data/seoConfig.js`
- `public/sitemap.xml`, `public/robots.txt`, `public/.htaccess`

## Админка (текущее состояние)
### Backend `admin/`
- JSON store: `admin/src/data/store.js`, `database.js`
- Работает: auth JWT, services, regions, pricing, articles, requests, dashboard, uploads
- Seed: `cd admin && npm run seed`
  - 9 services, 7 regions, 15 pricing, 8 articles (с полным HTML content)

### Frontend admin UI
- Роут: `/admin/*` (без Header/Footer сайта)
- Страницы: dashboard, services, regions, pricing, articles, requests
- API-клиент: `src/lib/adminApi.js`

### Синхронизация сайт ↔ админка
- `/ceny` — pricing из API (+ fallback `src/data/defaultPricing.js`)
- `/info` — articles из API (+ fallback `src/data/infoitems.js`)
- `/info/:slug` — HTML из API (+ fallback `src/data/articleContents.js`)
- `/uslugi`, `/uslugi/:slug`, Header dropdown — services из API (+ fallback `src/data/services.js`)
- `/regiony/:slug`, Header dropdown — regions из API (+ fallback `src/data/regions.js`)
- Иконки услуг: API хранит имя (`"Car"`), резолв в `src/lib/serviceIcons.js`
- SEO resolve (`resolveSeo.js`) пока ещё из статики — ок для билда без API
- `npm run seed` подтягивает HTML статей из `src/data/articleContents.js`
- Загрузка обложек статей: `POST /api/uploads` → `admin/uploads/`, в админке поле `type: "image"`; URL вида `/uploads/...` резолвится через `mediaUrl()`

## Что делать дальше (приоритет)
1. UX админки при необходимости (сортировка, preview HTML статей/услуг)
2. Прод: админ API на хостинг или отдельный backend; сейчас на проде только статический фронт
3. Новый git remote (раз GitHub забанен) — Origin/другой аккаунт
4. Не заливать локальный `dist` вслепую поверх прода без проверки домена `evakuator7.by`
5. Опционально: SEO/`resolveSeo` тоже через API или prebuild snapshot

## Полезные пути
```
src/App.jsx                 # роуты сайта + admin
src/pages/admin/*           # UI админки
src/components/Request.jsx  # заявки → API + Telegram
src/data/articleContents.js # HTML статей для seed/fallback
src/lib/serviceIcons.js     # map icon name → lucide
src/lib/matchBySlug.js      # slug/url match helpers
admin/src/index.js          # Express entry
admin/data/*.json           # данные админки
ftp-download/               # снимок прода с FTP (локально)
CONTINUITY.md               # этот файл
```

## Деплой сайта
```bash
npm run build
# залить содержимое dist/ в /www/evakuator7.by
# сохранить .htaccess, robots.txt, sitemap.xml, yandex_*.html
```

Обновляйте этот файл коротко после крупных изменений.
