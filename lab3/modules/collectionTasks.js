// Задания по коллекциям, функциям и классам (вариант по инициалам А. Я.).
// В алгоритмах используется while: количество шагов заранее неизвестно.

/** 1.1. Объединяет массив строк через указанный разделитель. */
export function concatenate(strings, separator = "") {
    if (!Array.isArray(strings) || !strings.every(value => typeof value === "string")) {
        throw new TypeError("Ожидается массив строк.");
    }
    let result = "";
    let index = 0;
    while (index < strings.length) {
        if (index > 0) result += separator;
        result += strings[index];
        index += 1;
    }
    return result;
}

/** 1.10. Удаляет из коллекции false, undefined, пустые строки, 0 и null. */
export function erase(values) {
    if (!Array.isArray(values)) throw new TypeError("Ожидается массив.");
    const result = [];
    let index = 0;
    while (index < values.length) {
        const value = values[index];
        const shouldRemove = value === false || value === undefined ||
            value === "" || value === 0 || value === null;
        if (!shouldRemove) result.push(value);
        index += 1;
    }
    return result;
}

/** 2.1. Находит НОД любого количества натуральных чисел (алгоритм Евклида). */
export function euclid(...numbers) {
    if (numbers.length === 0) {
        throw new Error("Передайте хотя бы одно натуральное число.");
    }
    const isNatural = value => Number.isSafeInteger(value) && value > 0;
    if (!numbers.every(isNatural)) {
        throw new TypeError("Все аргументы должны быть натуральными числами.");
    }

    const gcdPair = (first, second) => {
        let a = first;
        let b = second;
        while (b !== 0) {
            const remainder = a % b;
            a = b;
            b = remainder;
        }
        return a;
    };

    let result = numbers[0];
    let index = 1;
    while (index < numbers.length) {
        result = gcdPair(result, numbers[index]);
        index += 1;
    }
    return result;
}
