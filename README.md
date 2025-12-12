# Yokai Monitoring Dashboard

SPA на базе Next.js (App Router) для мониторинга аномалий (духов) в реальном времени.

## Технологии

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **TanStack Query** (React Query)
- **Zod** (валидация)
- **SCSS Modules** (стилизация)
- **Feature Sliced Design** (архитектура)

## Функциональность

- Список духов с информацией (имя, уровень угрозы, локация, статус)
- Захват духов с optimistic updates
- Real-time обновления через Server-Sent Events (SSE)
- Автоматическое обновление уровня угрозы каждые 5 секунд
- Обработка ошибок с откатом изменений (30% вероятность ошибки при захвате)

## Запуск проекта

### Локальная разработка

```bash
npm install
npm run dev
```

Приложение будет доступно по адресу http://localhost:3000

### Docker Compose (разработка)

```bash
docker-compose -f docker-compose.dev.yml up --build
```

### Docker Compose (продакшн)

```bash
docker-compose up --build
```

## Структура проекта

Проект использует архитектуру Feature Sliced Design:

```
app/                    # Next.js App Router
  monitoring/           # Страница /monitoring
  api/                  # Route Handlers
    spirits/            # CRUD операции для духов
    events/             # SSE endpoint
shared/                 # Общие модули
  ui/                   # UI компоненты
  lib/                  # Утилиты
  config/               # Конфигурация
entities/               # Бизнес-сущности
  spirit/               # Модель духа
features/               # Фичи
  capture-spirit/       # Захват духа
  spirit-list/          # Список духов
widgets/                # Виджеты
  monitoring-dashboard/ # Главный виджет
```

## API Endpoints

- `GET /api/spirits` - получить список всех духов
- `PATCH /api/spirits/capture` - захватить духа (30% вероятность ошибки)
- `GET /api/events` - SSE поток для real-time обновлений

## Особенности реализации

- **Optimistic Updates**: Интерфейс обновляется мгновенно при захвате духа
- **SSE**: Real-time обновления уровня угрозы каждые 5 секунд
- **Валидация**: Все входящие данные валидируются через Zod
- **Обработка ошибок**: Корректный откат изменений при ошибке захвата
