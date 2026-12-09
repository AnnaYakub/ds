const booksService = require('../services/booksService');
const getAllBooks = (req, res) => {
    // Поддерживаем и ?title=, и ?search=, и ?q= — что удобнее
    const query = req.query.search ?? req.query.q ?? req.query.title;
    const books = booksService.findAll(query);
    res.json(books);
};



const getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    const book = booksService.findOne(id);
    if (!book) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.json(book);
};

const createBook = (req, res) => {
    const { title, text, genre, age, price } = req.body;
    if (!title || !price) {
        return res.status(400).json({ error: 'Не все поля заполнены' });
    }
    const newBook = booksService.create({ title, text, genre, age, price });
    res.status(201).json(newBook);
};

const updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedBook = booksService.update(id, req.body);
    if (!updatedBook) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.json(updatedBook);
};

const deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const success = booksService.remove(id);
    if (!success) {
        return res.status(404).json({ error: 'Книга не найдена' });
    }
    res.status(204).send();
};

module.exports = {
    getAllBooks, getBookById, createBook, updateBook, deleteBook
};
