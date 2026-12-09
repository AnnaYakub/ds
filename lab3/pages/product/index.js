// lab3/pages/product/index.js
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
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    clickEdit() {
        const formPage = new StockFormPage(this.parent, this.id);
        formPage.render();
    }

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data) => {
            this.data = data;
            this.renderData();
        });
    }

    renderData() {
        if (!this.data) {
            this.pageRoot.insertAdjacentHTML(
                "beforeend",
                `<div class="catalog-empty">Книга не найдена</div>`
            );
            return;
        }

        const product = new ProductComponent(this.pageRoot);
        product.render(this.data);

        // Кнопка редактирования
        this.pageRoot.insertAdjacentHTML(
            "beforeend",
            `<button id="edit-button" class="btn btn-ast mt-3" type="button">✏️ Редактировать</button>`
        );
        document
            .getElementById("edit-button")
            .addEventListener("click", this.clickEdit.bind(this));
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