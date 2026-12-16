import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";
const DB_NAME = "ast-book-models";
const STORE_NAME = "models";
const activeViewers = new WeakMap();

function openModelDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}
export async function saveBookModel(bookId, file) {
    const db = await openModelDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readwrite");
        transaction.objectStore(STORE_NAME).put(file, String(bookId));
        transaction.oncomplete = () => { db.close(); resolve(); };
        transaction.onerror = () => { db.close(); reject(transaction.error); };
    });
}
async function getBookModel(bookId) {
    const db = await openModelDB();
    return new Promise((resolve, reject) => {
        const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(String(bookId));
        request.onsuccess = () => { db.close(); resolve(request.result || null); };
        request.onerror = () => { db.close(); reject(request.error); };
    });
}
function createFallbackBook() {
    const group = new THREE.Group();
    const coverMaterial = new THREE.MeshStandardMaterial({ color: 0x287a50, roughness: 0.8 });
    const pagesMaterial = new THREE.MeshStandardMaterial({ color: 0xf2e8cf, roughness: 1 });
    const cover = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 1.9), coverMaterial);
    cover.position.y = -0.02;
    const pages = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.13, 1.82), pagesMaterial);
    pages.position.y = 0.055;
    const backCover = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 1.9), coverMaterial);
    backCover.position.y = 0.13;
    group.add(cover, pages, backCover);
    return group;
}
export async function renderBook3D(container, bookId) {
    if (!container) return;
    const previousCleanup = activeViewers.get(container);
    if (previousCleanup) previousCleanup();
    container.innerHTML = "";
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f8f5);
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(2.8, 2.2, 3.2);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x64745f, 2));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(3, 5, 4);
    scene.add(light);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;
    let model = createFallbackBook();
    try {
        const file = await getBookModel(bookId);
        const loader = new GLTFLoader();
        if (file) {
            const url = URL.createObjectURL(file);
            try {
                const gltf = await new Promise((resolve, reject) => loader.load(url, resolve, undefined, reject));
                model = gltf.scene;
            } finally { URL.revokeObjectURL(url); }
        } else {
            // Публичная модель книги; пользовательский GLB из IndexedDB имеет приоритет.
            const gltf = await loader.loadAsync("https://vinish-models.pages.dev/books-and-scrolls/hardcover-book.glb");
            model = gltf.scene;
        }
    } catch (error) { console.warn("Не удалось загрузить GLB, показываем встроенную модель:", error); }
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 2 / (Math.max(size.x, size.y, size.z) || 1);
    model.scale.setScalar(scale);
    model.position.sub(center.multiplyScalar(scale));
    scene.add(model);
    const resize = () => {
        const width = Math.max(container.clientWidth, 240);
        const height = Math.max(container.clientHeight, 260);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    };
    resize();
    const observer = new ResizeObserver(resize);
    let animationId;
    const cleanup = () => {
        cancelAnimationFrame(animationId);
        observer.disconnect();
        controls.dispose();
        renderer.dispose();
        scene.traverse(object => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
                const materials = Array.isArray(object.material) ? object.material : [object.material];
                materials.forEach(material => material.dispose());
            }
        });
        container.innerHTML = "";
        activeViewers.delete(container);
    };
    activeViewers.set(container, cleanup);
    observer.observe(container);
    const animate = () => {
        animationId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    };
    animate();
    return cleanup;
}
