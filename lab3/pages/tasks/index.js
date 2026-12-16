import { concatenate, erase, euclid } from "../../modules/collectionTasks.js";

export class TasksPage {
    constructor(parent, onBack) {
        this.parent = parent;
        this.onBack = onBack;
    }

    getHTML() {
        return `
            <section class="tasks-page">
                <div class="catalog-header">
                    <h2>Практика: коллекции и функции</h2>
                    <p class="catalog-subtitle">Домашнее задание · вариант А. Я.</p>
                </div>
                <button class="btn btn-ast-outline mb-4" id="tasks-back">← Вернуться в каталог</button>
                <div class="tasks-card">
                    <h3>Задание 1.1 — concatenate</h3>
                    <p>Объединяет элементы массива строк с заданным разделителем.</p>
                    <label for="concat-values">Названия книг через запятую</label>
                    <input class="form-control mb-2" id="concat-values" value="Мастер и Маргарита,Преступление и наказание,Идиот">
                    <label for="concat-separator">Разделитель</label>
                    <input class="form-control mb-2" id="concat-separator" value=" • ">
                    <button class="btn btn-ast" id="concat-run">Выполнить concatenate</button>
                    <output class="tasks-result" id="concat-result"></output>
                </div>
                <div class="tasks-card">
                    <h3>Задание 1.10 — erase</h3>
                    <p>Удаляет из массива false, undefined, пустые строки, 0 и null.</p>
                    <p class="small text-muted">Для наглядности исходная коллекция содержит разные типы данных.</p>
                    <button class="btn btn-ast" id="erase-run">Выполнить erase</button>
                    <output class="tasks-result" id="erase-result"></output>
                </div>
                <div class="tasks-card">
                    <h3>Задание 2.1 — euclid</h3>
                    <p>Вычисляет наибольший общий делитель любого количества натуральных чисел.</p>
                    <label for="euclid-values">Введите числа через запятую</label>
                    <input class="form-control mb-2" id="euclid-values" value="84, 126, 210">
                    <button class="btn btn-ast" id="euclid-run">Вычислить НОД</button>
                    <output class="tasks-result" id="euclid-result"></output>
                </div>
                <div class="tasks-card">
                    <h3>Как задания связаны с каталогом АСТ</h3>
                    <p>Массив объектов книг — это коллекция. У каждой книги есть свойства (название, жанр, цена), а функции обрабатывают данные этой коллекции: формируют строку названий, очищают набор значений и находят НОД числовых характеристик.</p>
                </div>
            </section>
        `;
    }

    bindEvents() {
        this.parent.querySelector("#tasks-back").addEventListener("click", this.onBack);
        this.parent.querySelector("#concat-run").addEventListener("click", () => {
            try {
                const names = this.parent.querySelector("#concat-values").value
                    .split(",").map(value => value.trim());
                const separator = this.parent.querySelector("#concat-separator").value;
                this.parent.querySelector("#concat-result").textContent =
                    concatenate(names, separator);
            } catch (error) {
                this.parent.querySelector("#concat-result").textContent = error.message;
            }
        });

        this.parent.querySelector("#erase-run").addEventListener("click", () => {
            const bookCollection = [
                { title: "Мастер и Маргарита", price: 650 },
                false,
                undefined,
                "",
                0,
                null,
                { title: "Идиот", price: 520 }
            ];
            const cleaned = erase(bookCollection);
            this.parent.querySelector("#erase-result").textContent =
                "До: " + JSON.stringify(bookCollection) + " | После: " + JSON.stringify(cleaned);
        });

        this.parent.querySelector("#euclid-run").addEventListener("click", () => {
            const output = this.parent.querySelector("#euclid-result");
            try {
                const values = this.parent.querySelector("#euclid-values").value
                    .split(",").map(value => Number(value.trim()));
                output.textContent = "НОД = " + euclid(...values);
            } catch (error) {
                output.textContent = error.message;
            }
        });
    }

    render() {
        this.parent.innerHTML = this.getHTML();
        this.bindEvents();
    }
}
