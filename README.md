# QA App - Request Management System

Полнофункциональное приложение для управления заявками (requests) с фронтенд-приложением на React и REST API сервером.

## 🚀 Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск в режиме разработки

#### Вариант 1: Запуск всего (сервер + приложение)

```bash
npm run dev:all
```

Это запустит:

- API сервер на `http://localhost:3000`
- React приложение на `http://localhost:5173`

#### Вариант 2: Раздельный запуск

**Запуск сервера:**

```bash
npm run dev:server
```

**Запуск React приложения (в другом терминале):**

```bash
npm run dev
```

### 3. Сборка для продакшена

```bash
npm run build
```

## 📱 Функциональность

### Frontend (React + Material-UI)

- ✅ Список всех заявок
- ✅ Создание новой заявки
- ✅ Просмотр деталей заявки
- ✅ Редактирование заявки
- ✅ Удаление заявки
- ✅ Фильтрация по статусу
- ✅ Отображение ошибок и состояния загрузки

### Backend API (Express.js)

#### Endpoints

| Метод  | Endpoint            | Описание                  |
| ------ | ------------------- | ------------------------- |
| GET    | `/api/health`       | Проверка здоровья сервера |
| GET    | `/api/requests`     | Получить все заявки       |
| GET    | `/api/requests/:id` | Получить заявку по ID     |
| POST   | `/api/requests`     | Создать новую заявку      |
| PUT    | `/api/requests/:id` | Обновить заявку           |
| DELETE | `/api/requests/:id` | Удалить заявку            |

#### Примеры запросов

**Создать заявку:**

```bash
curl -X POST http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Исправить ошибку логина",
    "description": "Пользователи не могут войти через Google OAuth",
    "category": "Bug"
  }'
```

**Получить все заявки:**

```bash
curl http://localhost:3000/api/requests
```

**Обновить заявку:**

```bash
curl -X PUT http://localhost:3000/api/requests/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "closed",
    "title": "Новое название"
  }'
```

**Удалить заявку:**

```bash
curl -X DELETE http://localhost:3000/api/requests/1
```

## 📁 Структура проекта

```
qa-app/
├── src/                    # Frontend код
│   ├── app/               # Основное приложение
│   ├── entities/          # Типы и константы
│   ├── pages/             # Страницы
│   ├── shared/            # Общие компоненты и утилиты
│   │   ├── hooks/         # Custom React hooks
│   │   ├── store/         # Zustand хранилище (управление состоянием)
│   │   └── ui/            # UI компоненты
│   └── main.tsx           # Entry point
├── server/                # Backend код
│   ├── index.js           # Express сервер
│   └── db.json            # JSON база данных
├── package.json           # Зависимости и скрипты
├── tsconfig.json          # TypeScript конфигурация
└── vite.config.ts         # Vite конфигурация
```

## 🎨 Технологический стек

### Frontend

- **React 19** - UI библиотека
- **React Router v7** - Маршрутизация
- **Material-UI (MUI) v6** - UI компоненты
- **Zustand** - Управление состоянием
- **TypeScript** - Типизация
- **Vite** - Сборщик

### Backend

- **Node.js** - Runtime
- **Express.js** - Web фреймворк
- **CORS** - Кроссдоменные запросы
- **JSON файл** - База данных

## 📝 Валидация

### Заявки должны содержать:

- **Заголовок**: 3-100 символов
- **Описание**: 10-2000 символов
- **Категория**: Bug, Feature, Documentation, Support, Other
- **Статус**: open, in-progress, closed (по умолчанию open)

## 🔐 CORS

Сервер позволяет запросы с `http://localhost:5173` (React dev сервер).

Для изменения политики CORS отредактируйте `server/index.js`:

```javascript
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
  }),
);
```

## 📦 Сборка и развертывание

### Сборка фронтенда

```bash
npm run build
```

Результат находится в папке `dist/`

### Запуск сервера в продакшене

```bash
node server/index.js
```

## 🐛 Отладка

### Просмотр логов сервера

Сервер выводит подробные логи всех операций:

```
GET /api/requests - Получение всех заявок
POST /api/requests - Создание заявки
PUT /api/requests/:id - Обновление заявки
DELETE /api/requests/:id - Удаление заявки
```

### Просмотр данных

Данные хранятся в `server/db.json` и могут быть отредактированы вручную.
