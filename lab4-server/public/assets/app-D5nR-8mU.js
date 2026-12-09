(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function e(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=e(s);fetch(s.href,n)}})();class l{constructor(t){this.parent=t}getHTML(){return`
            <button id="back-button" class="btn btn-ast-outline mb-3" type="button">
                ← Домой
            </button>
        `}addListeners(t){document.getElementById("back-button").addEventListener("click",t)}render(t){const e=this.getHTML();this.parent.insertAdjacentHTML("beforeend",e),this.addListeners(t)}}class p{async request(t,e={}){const r=await fetch(t,e);let s=null;if(r.status!==204){const n=await r.text();if(n)try{s=JSON.parse(n)}catch{s=n}}if(!r.ok){const n=s&&s.error?s.error:`Ошибка запроса: HTTP ${r.status}`;throw new Error(n)}return s}get(t){return this.request(t)}post(t,e){return this.request(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}patch(t,e){return this.request(t,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}delete(t){return this.request(t,{method:"DELETE"})}}const i=new p;class h{constructor(){this.baseUrl=""}getStocks(){return`${this.baseUrl}/books`}getStockById(t){return`${this.baseUrl}/books/${t}`}createStock(){return`${this.baseUrl}/books`}removeStockById(t){return`${this.baseUrl}/books/${t}`}updateStockById(t){return`${this.baseUrl}/books/${t}`}}const a=new h;class u{constructor(t,e=null){this.parent=t,this.id=e,this.data=null}get pageRoot(){return document.getElementById("stock-form-page")}getHTML(){const t=!!this.id;return`
            <div id="stock-form-page" class="container mt-4">
                <h2 class="catalog-header" style="text-align:left;">
                    ${t?"Редактирование книги":"Добавление книги"}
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
                        <button class="btn btn-ast" type="submit">${t?"Сохранить изменения":"Добавить книгу"}</button>
                        <button class="btn btn-outline-secondary" id="cancel-button" type="button">Отмена</button>
                    </div>
                    <p class="form-error text-danger mt-3" role="alert"></p>
                </form>
            </div>
        `}fillForm(t){const e=this.pageRoot?.querySelector(".stock-form");!e||!t||["title","text","genre","age","price","cover"].forEach(r=>{e.elements[r]&&t[r]!==void 0&&(e.elements[r].value=t[r])})}clickBack(){new d(this.parent).render()}async getData(){if(this.id)try{this.data=await i.get(a.getStockById(this.id)),this.fillForm(this.data)}catch(t){const e=this.pageRoot?.querySelector(".form-error");e&&(e.textContent=t.message)}}async save(t){t.preventDefault();const e=this.pageRoot.querySelector(".stock-form"),r=e.querySelector(".form-error"),s=e.querySelector('button[type="submit"]'),n={title:e.elements.title.value.trim(),text:e.elements.text.value.trim(),genre:e.elements.genre.value.trim(),age:e.elements.age.value.trim(),price:Number(e.elements.price.value),cover:e.elements.cover.value.trim()||"linear-gradient(135deg, #7d1735, #c45b75)"};if(!n.title||e.elements.price.value===""||n.price<0){r.textContent="Укажите название книги и корректную цену.";return}s.disabled=!0,r.textContent="";try{this.id?await i.patch(a.updateStockById(this.id),n):await i.post(a.createStock(),n),new d(this.parent).render()}catch(c){r.textContent=c.message,s.disabled=!1}}render(){this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),new l(this.pageRoot).render(this.clickBack.bind(this)),this.pageRoot.querySelector(".stock-form").addEventListener("submit",this.save.bind(this)),document.getElementById("cancel-button").addEventListener("click",this.clickBack.bind(this)),this.getData()}}class b{constructor(t){this.parent=t}getHTML(t){return`
            <div class="card h-100 shadow-sm border-0 book-card" data-id="${t.id}">
                <div class="book-cover" style="background: ${t.cover};">
                    <span class="book-cover-title">${t.title}</span>
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${t.title}</h5>
                    <p class="card-text text-muted small flex-grow-1">${t.text}</p>

                    <div class="d-flex justify-content-between mb-2">
                        <span class="badge bg-success">${t.genre}</span>
                        <span class="badge bg-secondary">${t.age}</span>
                    </div>

                    <div class="book-price mb-3">${t.price} ₽</div>

                    <div class="d-flex gap-2">
                        <button class="btn btn-ast flex-fill btn-open"
                                data-id="${t.id}">Подробнее</button>
                        <button class="btn btn-danger-ast btn-delete"
                                data-id="${t.id}">Удалить</button>
                    </div>
                </div>
            </div>
        `}addListeners(t,e,r){const s=this.parent.querySelector(`.book-card[data-id="${t.id}"]`);s&&(s.querySelector(".btn-open").addEventListener("click",n=>{n.stopPropagation(),e(t.id)}),s.querySelector(".btn-delete").addEventListener("click",n=>{n.stopPropagation(),r(t.id)}))}render(t,e,r){const s=this.getHTML(t);this.parent.insertAdjacentHTML("beforeend",s),this.addListeners(t,e,r)}}class m{constructor(t){this.parent=t}getHTML(t){return`
            <div class="card border-0 shadow-sm mb-4">
                <div class="row g-0">
                    <div class="col-md-4">
                        <div class="product-cover" style="background: ${t.cover};">
                            ${t.title}
                        </div>
                    </div>
                    <div class="col-md-8">
                        <div class="card-body p-4">
                            <h2 class="mb-3 text-success">${t.title}</h2>
                            <p class="text-muted">${t.text}</p>

                            <div class="d-flex gap-2 mb-3">
                                <span class="badge bg-success">${t.genre}</span>
                                <span class="badge bg-secondary">${t.age}</span>
                            </div>

                            <div class="h4 text-success mb-0">${t.price} ₽</div>
                        </div>
                    </div>
                </div>
            </div>
        `}render(t){const e=this.getHTML(t);this.parent.insertAdjacentHTML("beforeend",e)}}class g{constructor(t,e){this.parent=t,this.id=e,this.data=null}get pageRoot(){return document.getElementById("product-page")}getHTML(){return'<div id="product-page"></div>'}clickBack(){new d(this.parent).render()}clickEdit(){new u(this.parent,this.id).render()}async getData(){try{this.data=await i.get(a.getStockById(this.id)),this.renderData()}catch(t){console.error("Не удалось получить книгу:",t),this.pageRoot&&(this.pageRoot.innerHTML=`<div class="catalog-empty">${t.message}</div>`)}}renderData(){const t=this.pageRoot;if(!t)return;if(!this.data){t.insertAdjacentHTML("beforeend",'<div class="catalog-empty">Книга не найдена</div>');return}new m(t).render(this.data),t.insertAdjacentHTML("beforeend",'<button id="edit-button" class="btn btn-ast mt-3" type="button">✏️ Редактировать</button>'),document.getElementById("edit-button").addEventListener("click",this.clickEdit.bind(this))}render(){this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),new l(this.pageRoot).render(this.clickBack.bind(this)),this.getData()}}class d{constructor(t){this.parent=t,this.books=[],this.filterText=""}async getData(){const t=this.filterText?`${a.getStocks()}?title=${encodeURIComponent(this.filterText)}`:a.getStocks();try{this.books=await i.get(t)||[],this.renderCards()}catch(e){console.error("Не удалось загрузить каталог:",e);const r=this.pageRoot;r&&(r.innerHTML=`<div class="catalog-empty">Не удалось загрузить книги: ${e.message}</div>`)}}get pageRoot(){return document.getElementById("main-page")}getHTML(){return`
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
        `}async deleteCard(t){try{await i.delete(a.removeStockById(t)),await this.getData()}catch(e){console.error("Не удалось удалить книгу:",e),alert(e.message)}}openProduct(t){new g(this.parent,t).render()}bindSearch(){const t=document.getElementById("catalog-search");t&&t.addEventListener("input",e=>{this.filterText=e.target.value,this.getData()})}bindAddButton(){const t=document.getElementById("catalog-add");t&&t.addEventListener("click",()=>this.openForm())}openForm(){new u(this.parent).render()}renderCards(){const t=this.pageRoot;if(t){if(t.innerHTML="",this.books.length===0){t.insertAdjacentHTML("beforeend",'<div class="catalog-empty">Ничего не найдено</div>');return}this.books.forEach(e=>{const r=document.createElement("div");r.className="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4",t.appendChild(r),new b(r).render(e,this.openProduct.bind(this),this.deleteCard.bind(this))})}}render(){this.parent.innerHTML="",this.parent.insertAdjacentHTML("beforeend",this.getHTML()),this.bindSearch(),this.bindAddButton(),this.getData()}}const f=document.getElementById("root"),v=new d(f);v.render();
