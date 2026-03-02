import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "fix-output-structure",
      apply: "build",
      enforce: "post",
      writeBundle() {
        // Move src/popup/index.html to popup/index.html
        const srcPath = path.resolve(__dirname, "dist/src/popup/index.html");
        const destPath = path.resolve(__dirname, "dist/popup/index.html");

        if (fs.existsSync(srcPath)) {
          fs.copyFileSync(srcPath, destPath);
          console.log("✓ popup/index.html moved to correct location");

          // Remove src directory if empty
          try {
            const srcPopupDir = path.resolve(__dirname, "dist/src/popup");
            fs.rmSync(srcPopupDir, { recursive: true, force: true });
            const srcDir = path.resolve(__dirname, "dist/src");
            if (fs.readdirSync(srcDir).length === 0) {
              fs.rmSync(srcDir, { recursive: true, force: true });
            }
          } catch (e) {
            // Ignore errors
          }
        }

        // Copy manifest.json to dist
        const manifestSrc = path.resolve(__dirname, "public/manifest.json");
        const manifestDest = path.resolve(__dirname, "dist/manifest.json");
        if (fs.existsSync(manifestSrc)) {
          fs.copyFileSync(manifestSrc, manifestDest);
          console.log("✓ manifest.json copied to dist/");
        }
      },
    },
  ],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        popup: path.resolve(__dirname, "src/popup/index.html"),
        background: path.resolve(__dirname, "src/background/index.js"),
        content: path.resolve(__dirname, "src/content/content.js"),
      },
      output: {
        entryFileNames: "[name]/[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
});
