const express = require('express');
const path = require('path');
const booksRouter = require('./routes/books');
const booksService = require('./services/booksService');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/books.json');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

booksService.init(DATA_FILE_PATH);

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// API располагается на том же домене, что и собранный клиент.
app.use('/books', booksRouter);

// Раздача production-сборки Vite. Файл public/index.html открывается по адресу /.
app.use(express.static(PUBLIC_DIR));

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});
