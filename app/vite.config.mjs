import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
  build: {
    rollupOptions: {
      input: ["index.html", "en.html"].map((name) =>
        fileURLToPath(new URL(name, import.meta.url)),
      ),
    },
  },
});
