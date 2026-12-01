# Continuity — Evacuator7 / spasminsk

Контекст для следующего чата. Не перечитывать весь репозиторий с нуля.

## Продукт
- Сайт эвакуатора: публичный домен **https://evakuator7.by**
- Локальная папка проекта: `spasminsk` (историческое имя)
- Стек сайта: Vite + React + React Router + Tailwind
- Админ API: Express в папке `admin/`, JSON-файлы в `admin/data/`

## Git
- Remote: `https://github.com/BlowTHEroW/evacuator7.git` (аккаунт **BlowTHEroW**)
- Старый `lowtheroow` — suspended, не использовать
- Ветка с работой: локально `main` уже запушена на новый remote
- PAT в чат не кидать; для терминала — `gh` в `~/.local/bin/gh` или Source Control в Cursor
- `photo/` в `.gitignore` (исходники фото); в проде/репо — копии в `public/images/`

## Хостинг
- cPanel/FTP: только **production build**, исходников нет
- FTP пользователь `cursor` (пароль не хранить в репо)
- Сайт на хосте: `/www/evakuator7.by`
- Старый WordPress: `/www/spasminsk.by` (не основной)
- **Фронт на хосте:** `npm run build` → залить `dist/` (сохранить `.htaccess`, robots, sitemap, yandex_*)
- **Бэк на хосте:** нужен Node.js (Setup Node.js App / VPS). Сейчас на проде только статический фронт; API локально или отдельно
- Перед билдом на прод: `VITE_ADMIN_API=https://…` (URL живого API)

## Запуск локально
```bash
# сайт
npm run dev

# админ API
cd admin && npm run dev
```
- Сайт: http://localhost:5173 (или http://127.0.0.1:5173)
- Админка UI: http://localhost:5173/admin
- API: http://localhost:3001
- Логин: `admin@evacuator7.by` / `Admin@123` (см. `admin/.env`)

## Секреты / env
- Корневой `.env` (не коммитить): `VITE_ADMIN_API`, `VITE_TG_BOT_TOKEN`, `VITE_TG_CHAT_ID`
- Пример: `.env.example`
- `admin/.env`: PORT, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, ALLOWED_ORIGINS

## SEO (уже сделано; на проде залито ранее)
- Canonical/domain = `https://evakuator7.by`, без `noindex`
- Sitemap/robots/.htaccess 301, FAQ, schema, yandex verify
- После нового деплоя: переотправить sitemap в GSC и Яндекс.Вебмастер

## Админка
### Backend `admin/`
- JSON store: `admin/src/data/store.js`, `database.js`
- API: auth JWT, services, regions, pricing, articles, requests, pages, dashboard, uploads
- Seed: `cd admin && npm run seed`
  - 9 services, 7 regions, 15 pricing, 8 articles (HTML), pages (`rossiya-belarus`)

### Frontend admin UI (`/admin/*`)
- dashboard, services, regions, pricing, articles, **rus (РФ–РБ)**, requests
- HTML-редактор TipTap: `src/components/admin/HtmlEditor.jsx` (услуги, регионы, статьи, РФ–РБ)
- Загрузка обложек статей: `type: "image"` + `POST /api/uploads` → `admin/uploads/`
- API-клиент: `src/lib/adminApi.js` (`mediaUrl`, `pages`, `upload`)

### Синхронизация сайт ↔ админка
- `/ceny` — pricing API + fallback
- `/info`, `/info/:slug` — articles API + fallback (`infoitems.js`, `articleContents.js`)
- `/uslugi`, `/uslugi/:slug`, Header — services API + fallback
- `/regiony/:slug`, Header — regions API + fallback
- `/rossiya-belarus` — pages API + `defaultRusPage.js`; админка `/admin/rus`
- Иконки услуг: строка в JSON → `serviceIcons.js`
- SEO `resolveSeo.js` пока из статики

## Фото (текущее состояние)
- Исходники пользователя: папка `photo/` (gitignored)
- Разложены в `public/images/`:
  - `fleet/fleet-01…10.jpg` — галерея на главной («Наша техника в работе»)
  - `articles/01…08.jpg` — обложки статей (вместо info.png)
  - `regions/*.jpg`, `services/*.jpg` — файлы есть, но **на карточках услуг фото пока не показываем** (не соответствуют услугам)
  - `evakuator.jpg`, `info.jpg` — общие
- Намерение: позже сделать **отдельное фото под каждую услугу**, тогда вернуть показ на `/uslugi` и в популярных услугах

## SEO (пакет Dec 2026, локально; на прод — после build)
- Коммерческие title/description: «от 60 BYN», «подача от 15 мин» (`seoConfig.js`)
- Единый NAP: `src/data/siteConfig.js` → футер, контакты, schema
- Мессенджеры: Telegram / Viber / WhatsApp в шапке главной, футере, контактах
- Главная: прайс-превью, автопомощь, районы/микрорайоны Минска, документы/страховая
- `/ceny`: фиксация цены, автопомощь, факторы цены
- `/regiony/minsk`: блок районов и микрорайонов
- FAQ расширен (автопомощь, чек для страховой)
- Schema: ContactPoint, sameAs мессенджеры, Offer от 60 BYN
- УНП `391721774`, email `spasminsk@gmail.com`, Instagram `spasminsk.by`

## Что делать дальше (приоритет)
1. **Задеплоить** этот SEO-пакет на evakuator7.by (`npm run build` + FTP)
2. Заполнить `siteConfig.unn`, сверить NAP с Google/Яндекс.Картами
3. Прод: admin API + `VITE_ADMIN_API`
4. Фото под каждую услугу → вернуть на карточки
5. Собрать реальные отзывы (Google/Яндекс) вместо/в дополнение к текстовым
6. Не заливать `dist` вслепую без проверки домена

## Полезные пути
```
src/App.jsx                      # роуты сайта + admin
src/pages/admin/RusPageAdmin.jsx # редактор РФ–РБ
src/components/admin/HtmlEditor.jsx
src/components/admin/ResourceCrud.jsx
src/data/defaultRusPage.js
src/data/articleContents.js
src/lib/adminApi.js
admin/src/routes/pagesRoutes.js
admin/data/pages.json
public/images/fleet|articles|services|regions
CONTINUITY.md
```

## Деплой сайта
```bash
# в .env перед билдом указать прод API, если уже есть
npm run build
# залить содержимое dist/ в /www/evakuator7.by
# сохранить .htaccess, robots.txt, sitemap.xml, yandex_*.html
```

Обновляйте этот файл коротко после крупных изменений.
