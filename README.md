# Дедлайны колледжа

Учебный проект по разработке REST API. Все примеры вымышлены.

[Описание полей](docs/model.md) · [Примеры событий](server/seed.json)

[Контракт API](docs/api.md) · [Четыре запроса Postman](postman/start.postman_collection.json)

## Запуск

В корне проекта выполните `node server/server.js` (Node.js 22 или выше). Откройте http://127.0.0.1:3187/events. Для остановки нажмите Ctrl+C.

Доступны GET /events и GET /events/{id}, POST /events, PATCH /events/{id}.
