const booksService = require('../services/booksService');

const getAllBooks = (req, res) => {
    const query = req.query.search ?? req.query.q ?? req.query.title;
    const books = booksService.findAll(query);
    res.json(books);
};

const getBookById = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = booksService.findOne(id);
    if (!book) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.json(book);
};

const createBook = (req, res) => {
    const { title, text, genre, age, price, cover } = req.body;
    if (!title || price === undefined || price === null || price === '') {
        return res.status(400).json({ error: 'Не все обязательные поля заполнены' });
    }

    const newBook = booksService.create({ title, text, genre, age, price: Number(price), cover });
    res.status(201).json(newBook);
};

const updateBook = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const updatedBook = booksService.update(id, req.body);
    if (!updatedBook) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.json(updatedBook);
};

const deleteBook = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const success = booksService.remove(id);
    if (!success) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.status(204).send();
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
