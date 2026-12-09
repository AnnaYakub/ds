import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const clientRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
    root: clientRoot,
    base: "/",
    publicDir: false,
    server: {
        proxy: {
            "/books": {
                target: "http://localhost:3000",
                changeOrigin: true
            }
        }
    },
    build: {
        outDir: resolve(clientRoot, "../lab4-server/public"),
        emptyOutDir: true,
        sourcemap: false,
        rollupOptions: {
            output: {
                entryFileNames: "assets/app-[hash].js",
                chunkFileNames: "assets/chunk-[hash].js",
                assetFileNames: "assets/[name]-[hash][extname]"
            }
        }
    }
});