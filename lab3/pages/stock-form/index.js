import { BackButtonComponent } from "../../components/back-button/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";
import { MainPage } from "../main/index.js";

export class StockFormPage {
    constructor(parent, id = null) {
        this.parent = parent;
        this.id = id;
        this.data = null;
    }

    get pageRoot() {
        return document.getElementById("stock-form-page");
    }

    getHTML() {
        const isEdit = Boolean(this.id);
        return `
            <div id="stock-form-page" class="container mt-4">
                <h2 class="catalog-header" style="text-align:left;">
                    ${isEdit ? "Редактирование книги" : "Добавление книги"}
                </h2>
                <form class="stock-form card p-4 border-0 shadow-sm">
                    <div class="mb-3">
                        <label class="form-label">Название</label>
                        <input name="title" type="text" class="form-control" placeholder="Введите название" required />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Описание</label>
                        <textarea name="text" class="form-control" rows="3" placeholder="Введите описание"></textarea>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Жанр</label>
                        <input name="genre" type="text" class="form-control" placeholder="Жанр" />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Возрастное ограничение</label>
                        <input name="age" type="text" class="form-control" placeholder="6+ / 12+ / 16+ / 18+" />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Цена, ₽</label>
                        <input name="price" type="number" min="0" step="0.01" class="form-control" placeholder="0" required />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Обложка (CSS-градиент)</label>
                        <input name="cover" type="text" class="form-control" placeholder="linear-gradient(...)" />
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-ast" type="submit">${isEdit ? "Сохранить изменения" : "Добавить книгу"}</button>
                        <button class="btn btn-outline-secondary" id="cancel-button" type="button">Отмена</button>
                    </div>
                    <p class="form-error text-danger mt-3" role="alert"></p>
                </form>
            </div>
        `;
    }

    fillForm(item) {
        const form = this.pageRoot?.querySelector(".stock-form");
        if (!form || !item) return;

        ["title", "text", "genre", "age", "price", "cover"].forEach((key) => {
            if (form.elements[key] && item[key] !== undefined) {
                form.elements[key].value = item[key];
            }
        });
    }

    clickBack() {
        new MainPage(this.parent).render();
    }

    async getData() {
        if (!this.id) return;
        try {
            this.data = await ajax.get(stockUrls.getStockById(this.id));
            this.fillForm(this.data);
        } catch (error) {
            const message = this.pageRoot?.querySelector(".form-error");
            if (message) message.textContent = error.message;
        }
    }

    async save(event) {
        event.preventDefault();
        const form = this.pageRoot.querySelector(".stock-form");
        const message = form.querySelector(".form-error");
        const submitButton = form.querySelector('button[type="submit"]');
        const data = {
            title: form.elements.title.value.trim(),
            text: form.elements.text.value.trim(),
            genre: form.elements.genre.value.trim(),
            age: form.elements.age.value.trim(),
            price: Number(form.elements.price.value),
            cover: form.elements.cover.value.trim() || "linear-gradient(135deg, #7d1735, #c45b75)"
        };

        if (!data.title || form.elements.price.value === "" || data.price < 0) {
            message.textContent = "Укажите название книги и корректную цену.";
            return;
        }

        submitButton.disabled = true;
        message.textContent = "";

        try {
            if (this.id) {
                await ajax.patch(stockUrls.updateStockById(this.id), data);
            } else {
                await ajax.post(stockUrls.createStock(), data);
            }
            new MainPage(this.parent).render();
        } catch (error) {
            message.textContent = error.message;
            submitButton.disabled = false;
        }
    }

    render() {
        this.parent.innerHTML = "";
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        this.pageRoot.querySelector(".stock-form")
            .addEventListener("submit", this.save.bind(this));
        document.getElementById("cancel-button")
            .addEventListener("click", this.clickBack.bind(this));

        this.getData();
    }
}
