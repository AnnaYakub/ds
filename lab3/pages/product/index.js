// lab3/pages/product/index.js
import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { StockFormPage } from "../stock-form/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";
import { renderBook3D, saveBookModel } from "../../modules/book3d.js";

export class ProductPage {
    constructor(parent, id) { this.parent = parent; this.id = id; this.data = null; }
    get pageRoot() { return document.getElementById("product-page"); }
    getHTML() { return `<div id="product-page"></div>`; }
    clickBack() { new MainPage(this.parent).render(); }
    clickEdit() { new StockFormPage(this.parent, this.id).render(); }
    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data) => {
            this.data = data;
            this.renderData();
        });
    }
    async renderData() {
        if (!this.data) {
            this.pageRoot.insertAdjacentHTML("beforeend", `<div class="catalog-empty">Книга не найдена</div>`);
            return;
        }
        new ProductComponent(this.pageRoot).render(this.data);
        const viewer = document.getElementById("book-3d-viewer");
        await renderBook3D(viewer, this.id);
        document.getElementById("book-glb-upload").addEventListener("change", async (event) => {
            const file = event.target.files[0];
            const status = document.getElementById("book-glb-status");
            if (!file) return;
            if (!file.name.toLowerCase().endsWith(".glb")) {
                status.textContent = "Выберите файл с расширением .glb.";
                return;
            }
            try {
                await saveBookModel(this.id, file);
                status.textContent = "Модель сохранена. Обновляем 3D-просмотр…";
                await renderBook3D(viewer, this.id);
                status.textContent = "Модель сохранена в IndexedDB для этой книги.";
            } catch (error) { status.textContent = "Не удалось сохранить модель: " + error.message; }
        });
        this.pageRoot.insertAdjacentHTML("beforeend",
            `<button id="edit-button" class="btn btn-ast mt-3" type="button">✏️ Редактировать</button>`);
        document.getElementById("edit-button").addEventListener("click", this.clickEdit.bind(this));
    }
    render() {
        this.parent.innerHTML = "";
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());
        new BackButtonComponent(this.pageRoot).render(this.clickBack.bind(this));
        this.getData();
    }
}
