/// lab3/pages/main/index.js
import { StockFormPage } from "../stock-form/index.js";
import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";



export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.books = [];        // теперь пусто, данные придут из API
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
                <input
                    type="text"
                    id="catalog-search"
                    class="catalog-search"
                    placeholder="Поиск по названию..."
                    value="${this.filterText}"
                />
                <button id="catalog-add" class="btn btn-ast" type="button">
                    + Добавить книгу
                </button>
            </div>

            <div id="main-page" class="row"></div>
        `;
    }

    deleteCard(id) {
        ajax.delete(stockUrls.removeStockById(id), () => {
            this.getData(); // перезапрашиваем список
        });
    }

    openProduct(id) {
        const productPage = new ProductPage(this.parent, id);
        productPage.render();
    }

    bindSearch() {
        const input = document.getElementById("catalog-search");
        if (!input) return;
        input.addEventListener("input", (e) => {
            this.filterText = e.target.value;
            this.getData(); // фильтрация через query-параметр
        });
    }

    bindAddButton() {
        const btn = document.getElementById("catalog-add");
        if (!btn) return;
        btn.addEventListener("click", () => this.openForm());
    }

    openForm() {
    const formPage = new StockFormPage(this.parent); // без id = режим создания
    formPage.render();
}
    renderCards() {
        const container = this.pageRoot;
        if (!container) return;

        container.innerHTML = "";

        if (this.books.length === 0) {
            container.insertAdjacentHTML(
                "beforeend",
                `<div class="catalog-empty">Ничего не найдено</div>`
            );
            return;
        }

        this.books.forEach((item) => {
            const wrapper = document.createElement("div");
            wrapper.className = "col-12 col-sm-6 col-lg-4 col-xl-3 mb-4";
            container.appendChild(wrapper);

            const card = new ProductCardComponent(wrapper);
            card.render(
                item,
                this.openProduct.bind(this),
                this.deleteCard.bind(this)
            );
        });
    }

    render() {
        this.parent.innerHTML = "";
        const html = this.getHTML();
        this.parent.insertAdjacentHTML("beforeend", html);

        this.bindSearch();
        this.bindAddButton();
        this.getData(); // загрузка с сервера
    }
}