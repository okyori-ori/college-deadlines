# Контракт REST API

Базовый адрес http://127.0.0.1:3187. Формат JSON, кодировка UTF-8. [Поля Event](model.md). Срок содержит дату, время и зону Z или смещение. Пример — 2026-12-19T14:00:00+08:00.

## GET /events

Без тела. Возвращает все события в items.

HTTP 200

```json
{
  "items": [
    {
      "id": 1,
      "title": "Схема базы библиотеки",
      "subject": "Базы данных",
      "type": "assignment",
      "dueAt": "2026-12-17T10:00:00+08:00",
      "status": "open"
    },
    {
      "id": 2,
      "title": "Двоичный поиск",
      "subject": "Алгоритмы",
      "type": "test",
      "dueAt": "2026-12-21T10:00:00+08:00",
      "status": "open"
    },
    {
      "id": 3,
      "title": "Устный экзамен",
      "subject": "Английский язык",
      "type": "exam",
      "dueAt": "2026-12-24T10:00:00+08:00",
      "status": "open"
    }
  ]
}
```

## GET /events/{id}

Целый id в пути. Без тела. При отсутствии записи возвращает 404.

HTTP 200

```json
{
  "id": 4,
  "title": "Макет каталога",
  "subject": "Веб-дизайн",
  "type": "assignment",
  "dueAt": "2026-12-19T14:00:00+08:00",
  "status": "open"
}
```

## POST /events

Обязательны непустые title и subject, type из assignment, test, exam и dueAt. Сервер выдаёт id и статус open. Ошибка ввода — 400.

Тело запроса

```json
{
  "title": "Макет каталога",
  "subject": "Веб-дизайн",
  "type": "assignment",
  "dueAt": "2026-12-19T14:00:00+08:00"
}
```

HTTP 201

```json
{
  "id": 4,
  "title": "Макет каталога",
  "subject": "Веб-дизайн",
  "type": "assignment",
  "dueAt": "2026-12-19T14:00:00+08:00",
  "status": "open"
}
```

## PATCH /events/{id}

Принимает dueAt и/или status (open, done). Остальные поля остаются прежними. Пустое тело, неизвестное поле и неверное значение дают 400, неизвестный id даёт 404.

Тело запроса

```json
{
  "dueAt": "2026-12-22T15:30:00+08:00"
}
```

HTTP 200

```json
{
  "id": 4,
  "title": "Макет каталога",
  "subject": "Веб-дизайн",
  "type": "assignment",
  "dueAt": "2026-12-22T15:30:00+08:00",
  "status": "open"
}
```

## Ошибки

POST http://127.0.0.1:3187/events → 400

```json
{
  "error": "Заполните поле title"
}
```

GET http://127.0.0.1:3187/events/999999 → 404

```json
{
  "error": "Событие не найдено"
}
```

PATCH http://127.0.0.1:3187/events/4 → 400

```json
{
  "error": "Нужен непустой объект JSON"
}
```
