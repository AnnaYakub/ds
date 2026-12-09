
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
        const isEdit = !!this.id;
        return `
            <div id="stock-form-page" class="container mt-4">
                <h2 class="catalog-header" style="text-align:left;">
                    ${isEdit ? "Редактирование книги" : "Добавление книги"}
                </h2>
                <form class="stock-form card p-4 border-0 shadow-sm" onsubmit="return false;">
                    <div class="mb-3">
                        <label class="form-label">Название</label>
                        <input name="title" type="text" class="form-control" placeholder="Введите название" />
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
                        <input name="price" type="number" class="form-control" placeholder="0" />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Обложка (CSS-градиент)</label>
                        <input name="cover" type="text" class="form-control" placeholder="linear-gradient(...)" />
                    </div>

                    <!-- Кнопки "Сохранить" НЕТ. Появится в ЛР6 -->
                </form>
            </div>
        `;
    }

    fillForm(item) {
        const form = this.pageRoot.querySelector(".stock-form");
        if (!form || !item) return;

        ["title", "text", "genre", "age", "price", "cover"].forEach((key) => {
            if (form.elements[key] && item[key] !== undefined) {
                form.elements[key].value = item[key];
            }
        });
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    getData() {
        if (!this.id) return; // режим добавления — поля пустые
        ajax.get(stockUrls.getStockById(this.id), (data) => {
            this.data = data;
            this.fillForm(data);
        });
    }

    render() {
        this.parent.innerHTML = "";
        const html = this.getHTML();
        this.parent.insertAdjacentHTML("beforeend", html);

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        this.getData();
    }
}