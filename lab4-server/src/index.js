const express = require('express');
const path = require('path');
const cors = require('cors'); // 1. Подключаем CORS
const booksRouter = require('./routes/books');
const booksService = require('./services/booksService');

const app = express(); // 2. Сначала создаем приложение
const PORT = 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/books.json');
booksService.init(DATA_FILE_PATH);

app.use(cors()); // 3. Только теперь используем app для CORS!
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use('/books', booksRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});