// books.js
// Единый источник данных о книгах.
// Используется и сервером (Node.js), и фронтендом (браузер).

const booksMock = [
    {
        id: 1,
        slug: "ten-gory",
        title: "Тень горы",
        text: "Продолжение культового романа «Шантарам» о жизни и свободе.",
        genre: "Роман",
        age: "18+",
        price: 890,
        cover: "linear-gradient(135deg, #27ae60, #1e8449)"
    },
    {
        id: 2,
        slug: "duna",
        title: "Дюна",
        text: "Легендарная сага о пустынной планете Арракис и специи.",
        genre: "Фантастика",
        age: "16+",
        price: 1250,
        cover: "linear-gradient(135deg, #3498db, #2980b9)"
    },
    {
        id: 3,
        slug: "master-i-margarita",
        title: "Мастер и Маргарита",
        text: "Мистический роман Михаила Булгакова о любви и свободе.",
        genre: "Классика",
        age: "16+",
        price: 720,
        cover: "linear-gradient(135deg, #e67e22, #d35400)"
    },
    {
        id: 4,
        slug: "garri-potter",
        title: "Гарри Поттер и философский камень",
        text: "Первая книга о юном волшебнике и школе Хогвартс.",
        genre: "Фэнтези",
        age: "6+",
        price: 980,
        cover: "linear-gradient(135deg, #9b59b6, #8e44ad)"
    },
    {
        id: 5,
        slug: "1984",
        title: "1984",
        text: "Антиутопия Джорджа Оруэлла о тотальном контроле и свободе мысли.",
        genre: "Антиутопия",
        age: "16+",
        price: 640,
        cover: "linear-gradient(135deg, #e74c3c, #c0392b)"
    },
    {
        id: 6,
        slug: "sapiens",
        title: "Sapiens. Краткая история человечества",
        text: "Как Homo sapiens стал господствующим видом на Земле.",
        genre: "Научпоп",
        age: "12+",
        price: 1100,
        cover: "linear-gradient(135deg, #1abc9c, #16a085)"
    },
    {
        id: 7,
        slug: "malenkiy-prints",
        title: "Маленький принц",
        text: "Философская сказка о добре, дружбе и ответственности.",
        genre: "Сказка",
        age: "6+",
        price: 550,
        cover: "linear-gradient(135deg, #f39c12, #e67e22)"
    },
    {
        id: 8,
        slug: "shantaram",
        title: "Шантарам",
        text: "История беглеца, нашедшего дом в сердце Бомбея.",
        genre: "Роман",
        age: "18+",
        price: 950,
        cover: "linear-gradient(135deg, #34495e, #2c3e50)"
    }
];

// Для Node.js — экспорт через module.exports
if (typeof module !== "undefined" && module.exports) {
    module.exports = { booksMock };
}

// Для браузера — глобальная переменная
if (typeof window !== "undefined") {
    window.booksMock = booksMock;
}