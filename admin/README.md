# 🚚 Admin API - Эвакуатор Минск

## 🎯 Описание

RESTful API для администрирования эвакуаторного сервиса:
- Управление услугами, регионами, ценами, статьями
- Работа с заявками и статистикой
- Простая авторизация через JWT

## 📦 Установка

```bash
cd admin
npm install
```

## 🔧 Настройка

Создайте файл `.env`:

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_PATH=./data/admin.db
ADMIN_EMAIL=admin@evacuator7.by
ADMIN_PASSWORD=Admin@123
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3001
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5000000
```

## 🚀 Запуск

```bash
npm run dev
```

API будет доступен на: `http://localhost:3001`

## 🔐 Авторизация

**Логин:** `admin@evacuator7.by`  
**Пароль:** `Admin@123`

```bash
POST /api/auth/login
{
  "email": "admin@evacuator7.by",
  "password": "Admin@123"
}
```

Ответ: `{"token": "...", "user": {"id": "...", "email": "...", "role": "admin"}}`

## 📚 API Endpoints

### Auth
- `POST /api/auth/login` - Войти в систему
- `POST /api/auth/register` - Зарегистрироваться
- `GET /api/auth/check` - Проверить авторизацию

### Services (Услуги)
- `GET /api/services` - Список всех услуг
- `GET /api/services/:id` - Одна услуга
- `POST /api/services` - Создать услугу
- `PUT /api/services/:id` - Обновить услугу
- `DELETE /api/services/:id` - Удалить услугу
- `GET /api/services/search?q=...` - Поиск услуг

### Regions (Регионы)
- `GET /api/regions` - Список регионов
- `GET /api/regions/:id` - Один регион
- `POST /api/regions` - Создать регион
- `PUT /api/regions/:id` - Обновить регион
- `DELETE /api/regions/:id` - Удалить регион

### Dashboard
- `GET /api/dashboard/stats` - Статистика
- `GET /api/dashboard/today-requests` - Заявки сегодня
- `GET /api/dashboard/recent-requests` - Последние заявки
- `PUT /api/dashboard/:id/status` - Обновить статус заявки

### Uploads
- `POST /api/uploads` - Загрузить файл
- `GET /api/uploads/list` - Список файлов

## 📝 Пример запроса

```bash
curl -X POST http://localhost:3001/api/services \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "evakuator-legkovoy",
    "title": "Эвакуация легковых авто",
    "metaTitle": "Эвакуатор для легковых автомобилей",
    "content": "<p>Контент...</p>"
  }'
```

## 🗄 База данных

SQLite база данных хранится в: `./data/admin.db`

**Таблицы:**
- `users` - Пользователи
- `services` - Услуги
- `regions` - Регионы
- `pricing` - Цены
- `articles` - Статьи
- `requests` - Заявки
- `submissions` - Заявки с сайта
- `settings` - Настройки

## 🔒 Безопасность

- JWT аутентификация
- Rate limiting (100 запросов/15 мин)
- CORS конфигурация
- Helmet headers
- Базовая валидация

## 🛠 Возможности

✅ Управление услугами CRUD  
✅ Управление регионами CRUD  
✅ Управление ценами  
✅ Управление статьями  
✅ Просмотр заявок  
✅ Изменение статусов заявок  
✅ Загрузка изображений  
✅ SEO настройка (title, description)  
✅ Статистика в реальном времени

## 📞 Поддержка

Создавайте issues или обращайтесь с вопросами.

---

**Created for Evacuator7** ❤️
