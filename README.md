# Созвон · Календарь звонков

[![hexlet-check](https://github.com/0x100/ai-for-developers-project-386/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/0x100/ai-for-developers-project-386/actions/workflows/hexlet-check.yml)
[![Check](https://github.com/0x100/ai-for-developers-project-386/actions/workflows/check.yml/badge.svg)](https://github.com/0x100/ai-for-developers-project-386/actions/workflows/check.yml)

[Учебный проект Хекслета](https://ru.hexlet.io/programs/ai-for-developers).
Один владелец, общий календарь, запись без регистрации.

## Сценарий

1. Откройте «Владельцу» и создайте тип встречи с идентификатором `review`, названием «Разбор проекта», описанием и длительностью 60 минут.
2. Как гость нажмите «Выбрать встречу», выберите «Разбор проекта», завтрашнюю дату и 10:00. Укажите псевдоним и подтвердите запись.
3. Проверьте подтверждение и откройте «Владельцу». В списке появится встреча с 10:00 до 11:00. Для другого типа встречи начало в 10:30 уже недоступно, в 11:00 можно записаться.

Расписание открыто на 14 дней с завтрашнего дня, ежедневно с 09:00 до 18:00 МСК (UTC+3). Время начала кратно 15 минутам.
Все страницы публичны. Используйте вымышленные имена. После перезапуска процесса созданные типы встреч и бронирования сбрасываются.

## Локальный запуск

Нужен Node.js 26.13.0. Сервер использует встроенный HTTP-модуль, клиент собирается Vite.

```sh
npm ci
npm run build
npm start
```

Откройте [localhost:8080](http://localhost:8080). Для смены порта задайте `PORT`.

## Проверки

```sh
npx playwright install chromium --only-shell
npm run check
```

Общая команда собирает клиент, запускает Oxlint, проверку типов, тесты HTTP и Playwright с настоящим сервером.
