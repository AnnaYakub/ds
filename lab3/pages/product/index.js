import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { StockFormPage } from "../stock-form/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
        this.data = null;
    }

    get pageRoot() {
        return document.getElementById("product-page");
    }

    getHTML() {
        return `<div id="product-page"></div>`;
    }

    clickBack() {
        new MainPage(this.parent).render();
    }

    clickEdit() {
        new StockFormPage(this.parent, this.id).render();
    }

    async getData() {
        try {
            this.data = await ajax.get(stockUrls.getStockById(this.id));
            this.renderData();
        } catch (error) {
            console.error("Не удалось получить книгу:", error);
            if (this.pageRoot) {
                this.pageRoot.innerHTML = `<div class="catalog-empty">${error.message}</div>`;
            }
        }
    }

    renderData() {
        const container = this.pageRoot;
        if (!container) return;

        if (!this.data) {
            container.insertAdjacentHTML(
                "beforeend",
                `<div class="catalog-empty">Книга не найдена</div>`
            );
            return;
        }

        const product = new ProductComponent(container);
        product.render(this.data);

        container.insertAdjacentHTML(
            "beforeend",
            `<button id="edit-button" class="btn btn-ast mt-3" type="button">✏️ Редактировать</button>`
        );
        document
            .getElementById("edit-button")
            .addEventListener("click", this.clickEdit.bind(this));
    }

    render() {
        this.parent.innerHTML = "";
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        this.getData();
    }
}
