// lab3/pages/product/index.js
import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { StockFormPage } from "../stock-form/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";
import { renderBook3D, saveBookModel } from "../../modules/book3d.js";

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

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data) => {
            this.data = data;
            this.renderData();
        });
    }

    async renderData() {
        if (!this.data) {
            this.pageRoot.insertAdjacentHTML("beforeend",
                `<div class="catalog-empty">Книга не найдена</div>`);
            return;
        }

        new ProductComponent(this.pageRoot).render(this.data);

        // Three.js: модель отображается рядом с обложкой книги.
        this.pageRoot.insertAdjacentHTML("beforeend", `
            <section class="book-3d-section">
                <div class="book-3d-heading">
                    <h3>3D-модель книги</h3>
                    <p>Вращайте модель мышью. Можно загрузить собственный файл формата GLB.</p>
                </div>
                <div id="book-3d-viewer" class="book-model-viewer"></div>
                <div class="book-model-controls">
                    <label class="form-label" for="book-glb-upload">Загрузить свою модель (.glb)</label>
                    <input class="form-control" id="book-glb-upload" type="file" accept=".glb,model/gltf-binary">
                    <small id="book-glb-status" class="text-muted">Модель хранится в браузере (IndexedDB) для этой книги.</small>
                    <a class="btn btn-ast-outline mt-2" target="_blank" rel="noopener"
                       href="model-view.html?bookId=${encodeURIComponent(this.id)}">Открыть отдельный 3D-просмотр</a>
                </div>
            </section>
        `);

        const viewer = document.getElementById("book-3d-viewer");
        renderBook3D(viewer, this.id);

        const upload = document.getElementById("book-glb-upload");
        upload.addEventListener("change", async (event) => {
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
            } catch (error) {
                status.textContent = "Не удалось сохранить модель: " + error.message;
            }
        });

        this.pageRoot.insertAdjacentHTML("beforeend",
            `<button id="edit-button" class="btn btn-ast mt-3" type="button">✏️ Редактировать</button>`);
        document.getElementById("edit-button")
            .addEventListener("click", this.clickEdit.bind(this));
    }

    render() {
        this.parent.innerHTML = "";
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());
        new BackButtonComponent(this.pageRoot).render(this.clickBack.bind(this));
        this.getData();
    }
}
