# MiniBlog

Пет-проект: небольшой блог с публичной лентой и админ-панелью на Vue 3.

## Возможности

- лента публикаций с пагинацией (PrimeVue Paginator);
- страница поста с навигацией «предыдущий / следующий» и листанием стрелками `←` `→`;
- админ-панель: создание, редактирование и удаление постов;
- регистрация и вход с проверкой данных по `db.json`;
- адаптивная вёрстка под мобильные и десктоп;
- единый дизайн: Montserrat, zinc/indigo, карточки с мягкими тенями.

## Стек

- **Vue 3** — Composition API, `<script setup>`;
- **Vite** — dev-сервер и сборка;
- **Vue Router** — маршруты и guard для админки;
- **Pinia** — состояние постов и авторизации;
- **Tailwind CSS 4** — стили и адаптив;
- **PrimeVue 5** — Paginator;
- **Axios** — HTTP-запросы;
- **json-server** — тестовый REST API из `db.json`.

## Запуск

Нужны два терминала.

```sh
npm install
```

```sh
# терминал 1 — тестовый API на http://localhost:3000
npm run db
```

```sh
# терминал 2 — dev-сервер Vite
npm run dev
```

После запуска открой адрес, который выведет Vite (обычно `http://localhost:5173`).

## Переменные окружения

Скопируй `.env.example` в `.env` и при необходимости поменяй адрес API:

```env
VITE_API_URL=http://localhost:3000
```

## Деплой: GitHub Pages + Render

Проект разделён на две части:

- **фронтенд** собирается в статику и публикуется на GitHub Pages;
- **API** (`json-server`) запускается отдельным web-service на [Render](https://render.com).

### 1. Поднять API на Render

В Render: **New → Blueprint**, подключить этот репозиторий. Render прочитает `render.yaml` и создаст сервис `miniblog-api`.

Если Blueprint не используется, создай **New → Web Service** с настройками:

```text
Build Command: npm ci
Start Command: npx json-server db.json --host 0.0.0.0 --port $PORT
Health Check Path: /post/1
```

После деплоя скопируй публичный адрес вида `https://miniblog-api.onrender.com`.

> На бесплатном тарифе Render сервис засыпает после простоя, а изменения в `db.json` могут сбрасываться при перезапуске. Для постоянного хранения нужен платный persistent disk или настоящая база данных.

### 2. Настроить GitHub Pages

В репозитории: **Settings → Secrets and variables → Actions → Variables → New repository variable**:

```text
Name:  VITE_API_URL
Value: https://miniblog-api.onrender.com
```

Затем **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Workflow `.github/workflows/deploy-pages.yml` собирает проект и публикует его. Если Pages ещё не включён, `actions/configure-pages` попробует включить его автоматически.

Запустить деплой можно вручную: **Actions → Deploy to GitHub Pages → Run workflow**. Он также запускается при каждом пуше в `main`.

Сайт будет доступен по адресу:

```text
https://<username>.github.io/<repo>/
```

Для клиентских маршрутов вроде `/posts/2` workflow копирует `index.html` в `404.html`, поэтому прямые ссылки на страницы постов тоже открываются.

> Если `VITE_API_URL` не задан, workflow не упадёт: он покажет уведомление и пропустит сборку/деплой, чтобы не публиковать заведомо нерабочий сайт. После добавления переменной запусти его ещё раз.

## Скрипты

| Команда | Что делает |
| --- | --- |
| `npm run dev` | запускает dev-сервер Vite |
| `npm run db` | поднимает json-server на порту 3000 |
| `npm run build` | собирает production-версию в `dist` |
| `npm run preview` | локально предпросматривает сборку |

## Структура

```text
src/
├─ api/          # axios-инстанс
├─ assets/       # глобальные стили и шрифты
├─ layouts/      # ClientLayout и AdminLayout
├─ pages/
│  ├─ admin/     # дашборд и CRUD постов
│  ├─ auth/      # вход и регистрация
│  └─ posts/     # лента и страница поста
├─ router/       # маршруты и guard
└─ stores/       # Pinia: auth, post
```

## Демо-авторизация

Это учебный проект. Пользователи и пароли хранятся в `db.json` **в открытом виде**, проверка выполняется на клиенте, а сессия — в `localStorage`. Так делать нельзя в реальном продукте: нужен бэкенд с хешированием паролей (bcrypt/argon2), HTTPS и серверная проверка доступа.

## Данные

`db.json` содержит коллекции `post` (20 публикаций) и `users`. json-server сам генерирует `id` при создании записей.
