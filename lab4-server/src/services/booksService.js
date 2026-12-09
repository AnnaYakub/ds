const fileService = require('./fileService');

let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

// Список с фильтрацией по названию
// Список с фильтрацией по всем полям
const findAll = (query) => {
    const books = fileService.readData(dataFilePath);
    if (!query) return books;

    const search = String(query).toLowerCase().trim();

    return books.filter(book => {
        // Ищем совпадение во всех строковых полях + в цене
        return Object.values(book).some(value => {
            if (value === null || value === undefined) return false;
            return String(value).toLowerCase().includes(search);
        });
    });
};


// Получение по ID
const findOne = (id) => {
    const books = fileService.readData(dataFilePath);
    return books.find(book => book.id === id);
};

// Добавление
const create = (bookData) => {
    const books = fileService.readData(dataFilePath);
    const newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    const newBook = { id: newId, ...bookData };
    books.push(newBook);
    fileService.writeData(dataFilePath, books);
    return newBook;
};

// Редактирование
const update = (id, bookData) => {
    const books = fileService.readData(dataFilePath);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return null;
    
    books[index] = { ...books[index], ...bookData };
    fileService.writeData(dataFilePath, books);
    return books[index];
};

// Удаление
const remove = (id) => {
    const books = fileService.readData(dataFilePath);
    const filteredBooks = books.filter(b => b.id !== id);
    if (filteredBooks.length === books.length) return false;
    
    fileService.writeData(dataFilePath, filteredBooks);
    return true;
};

module.exports = { init, findAll, findOne, create, update, remove };