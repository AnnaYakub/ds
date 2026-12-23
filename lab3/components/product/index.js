// lab3/components/product/index.js
// Компонент подробной информации о книге с областью 3D-просмотра.
export class ProductComponent {
    constructor(parent) { this.parent = parent; }
    getHTML(data) {
        return `
            <div class="card border-0 shadow-sm mb-4">
                <div class="row g-0">
                    <div class="col-md-4">
                        <div class="product-cover" style="background: ${data.cover};">${data.title}</div>
                    </div>
                    <div class="col-md-8">
                        <div class="card-body p-4">
                            <h2 class="mb-3 text-success">${data.title}</h2>
                            <p class="text-muted">${data.text}</p>
                            <div class="d-flex gap-2 mb-3">
                                <span class="badge bg-success">${data.genre}</span>
                                <span class="badge bg-secondary">${data.age}</span>
                            </div>
                            <div class="h4 text-success mb-3">${data.price} ₽</div>
                            <h3 class="book-3d-heading">3D-модель книги</h3>
                            <div id="book-3d-viewer" class="book-model-viewer"></div>
                            <label class="form-label mt-3" for="book-glb-upload">Загрузить свою модель (.glb)</label>
                            <input class="form-control" id="book-glb-upload" type="file" accept=".glb,model/gltf-binary">
                            <small id="book-glb-status" class="text-muted">Модель хранится в браузере (IndexedDB) для этой книги.</small>
                            <p class="small text-muted mt-2">Без загруженного GLB используется встроенная демонстрационная модель книги.</p>
                            <a class="btn btn-ast-outline mt-2" target="_blank" rel="noopener"
                               href="model-view.html?bookId=${encodeURIComponent(data.id)}">Открыть отдельный 3D-просмотр</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    render(data) { this.parent.insertAdjacentHTML("beforeend", this.getHTML(data)); }
}
