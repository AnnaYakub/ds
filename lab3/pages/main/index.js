/// lab3/pages/main/index.js
import { StockFormPage } from "../stock-form/index.js";
import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";
import { TasksPage } from "../tasks/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.books = [];
        this.filterText = "";
    }

    getData() {
        const url = this.filterText
            ? `${stockUrls.getStocks()}?title=${encodeURIComponent(this.filterText)}`
            : stockUrls.getStocks();

        ajax.get(url, (data) => {
            this.books = data || [];
            this.renderCards();
        });
    }

    get pageRoot() {
        return document.getElementById("main-page");
    }

    getHTML() {
        return `
            <div class="catalog-header">
                <h2>Каталог книг</h2>
                <p class="catalog-subtitle">Издательская группа «АСТ»</p>
            </div>

            <div class="catalog-toolbar">
                <input type="text" id="catalog-search" class="catalog-search"
                    placeholder="Поиск по названию..." value="${this.filterText}" />
                <div class="catalog-actions">
                    <button id="catalog-tasks" class="btn btn-ast-outline" type="button">Задания по JS</button>
                    <button id="catalog-add" class="btn btn-ast" type="button">+ Добавить книгу</button>
                </div>
            </div>

            <div id="main-page" class="row"></div>
        `;
    }

    deleteCard(id) {
        ajax.delete(stockUrls.removeStockById(id), () => this.getData());
    }

    openProduct(id) {
        new ProductPage(this.parent, id).render();
    }

    bindSearch() {
        const input = document.getElementById("catalog-search");
        if (!input) return;
        input.addEventListener("input", (event) => {
            this.filterText = event.target.value;
            this.getData();
        });
    }

    bindAddButton() {
        const button = document.getElementById("catalog-add");
        if (button) button.addEventListener("click", () => this.openForm());
    }

    bindTasksButton() {
        const button = document.getElementById("catalog-tasks");
        if (button) {
            button.addEventListener("click", () => {
                new TasksPage(this.parent, () => this.render()).render();
            });
        }
    }

    openForm() {
        new StockFormPage(this.parent).render();
    }

    renderCards() {
        const container = this.pageRoot;
        if (!container) return;
        container.innerHTML = "";

        if (this.books.length === 0) {
            container.insertAdjacentHTML("beforeend", `<div class="catalog-empty">Ничего не найдено</div>`);
            return;
        }

        this.books.forEach((item) => {
            const wrapper = document.createElement("div");
            wrapper.className = "col-12 col-sm-6 col-lg-4 col-xl-3 mb-4";
            container.appendChild(wrapper);
            new ProductCardComponent(wrapper).render(
                item, this.openProduct.bind(this), this.deleteCard.bind(this)
            );
        });
    }

    render() {
        this.parent.innerHTML = "";
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());
        this.bindSearch();
        this.bindAddButton();
        this.bindTasksButton();
        this.getData();
    }
}
