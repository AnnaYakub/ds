# Лабораторная работа №6

## Запуск в режиме разработки

1. В корне репозитория выполнить `npm install` (установка Bootstrap из корневого package.json).
2. В отдельном терминале запустить API: `npm start --prefix lab4-server`.
3. Установить Vite: `npm install --prefix lab3`.
4. Запустить клиент: `npm run dev --prefix lab3`.

Vite проксирует запросы `/books` на `http://localhost:3000`.

## Production-сборка

Из корня репозитория выполнить:

```bash
npm install
npm install --prefix lab3
npm run build --prefix lab3
npm start --prefix lab4-server
```

Vite создаёт production-файлы в `lab4-server/public`. Express раздаёт их с того же домена, что и API.

## Что изменено

- XMLHttpRequest заменён на Fetch API.
- Методы API возвращают Promise; обработка выполняется через async/await и try/catch.
- Добавлены создание и редактирование книги через POST и PATCH.
- Запросы используют относительный путь `/books`, поэтому production-клиент и API имеют один origin и не требуют CORS.
- Vite собирает клиент без sourcemap, чтобы в DevTools Sources не раскрывались исходные модули.
