# Test Task

Web app with JWT auth and product list using [DummyJSON API](https://dummyjson.com).

---

## Run

### Local

```bash
npm install
npm run dev
```

→ http://localhost:3000

### Production

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t test-task .
docker run -p 3000:3000 test-task
```

---

## Demo credentials

- **Login:** `emilys`
- **Password:** `emilyspass`

## Q&A

### 1. HTTP-only cookies — why not used?

DummyJSON responds with `Access-Control-Allow-Origin: *`. With that header, browsers block sending credentials (cookies). To use cookies, the server would need `Access-Control-Allow-Origin: <origin>` and `Access-Control-Allow-Credentials: true`, which DummyJSON does not support. JWT is therefore sent in the `Authorization` header instead.

### 2. Self-evaluation (7/10)

Core functionality is in place, but UX/UI can be improved: clearer error states, better loading feedback (skeletons, progress), accessibility (ARIA, keyboard nav), validation feedback in forms, empty states, and more consistent responsive behavior.

### 3. If this were a production project with more time

**Code:**  
Dependency inversion and abstractions (e.g. auth/api clients) for easier testing; unit and E2E tests; error boundaries and structured error handling; centralized logging; API layer with retries and better error mapping.

**Features:**  
i18n, theme switching, PWA basics (offline, install), analytics, optional PWA push notifications.

### 4. AI usage

Used for code structure, refactoring, boilerplate, and documentation.

---

## Вопросы и ответы (RU)

### 1. Какие сложности, если они были, возникли при выполнении тестового задания?

DummyJSON возвращает `Access-Control-Allow-Origin: *`. При таком заголовке браузеры запрещают отправку credentials (cookies). Для cookies сервер должен вернуть `Access-Control-Allow-Origin: <origin>` и `Access-Control-Allow-Credentials: true`, чего DummyJSON не поддерживает. Поэтому JWT передаётся в заголовке `Authorization`.

### 2. Как вы оцениваете полноту и качество своей реализации?

Базовая функциональность реализована, но UX/UI можно улучшить: более явные состояния ошибок, качественная загрузка (скелетоны, прогресс), доступность (ARIA, клавиатурная навигация), валидация форм, empty states, более ровное адаптивное поведение.

### 3. Если бы это был production-проект и у вас было больше времени, какие изменения или доработки вы бы внесли?

**Код:**  
Инверсия зависимостей и абстракции (auth/api клиенты) для тестирования; unit- и E2E-тесты; error boundaries и структурированная обработка ошибок; централизованное логирование; слой API с retry и улучшенным маппингом ошибок.

**Фичи:**  
i18n, переключение тем, PWA (офлайн, установка), аналитика, push-уведомления.

### 4. Уточните пожалуйста, использовали ли вы ИИ при выполнении и если использовали, то для чего конкретно. Это важно для корректной оценки.

Использовался для структурирования кода, рефакторинга, шаблонов и документации.
