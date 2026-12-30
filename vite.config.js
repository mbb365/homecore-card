import { defineConfig } from "vite";

export default defineConfig({
  build: {
    assetsInlineLimit: 1024 * 1024, // the feeder's photo of the cat rides inside the one file HACS serves
    lib: {
      entry: "src/homecore-card.js",
      formats: ["es"],
      fileName: () => "homecore-card.js",
    },
    outDir: "dist",
    emptyOutDir: true,
    minify: true,
  },
});
