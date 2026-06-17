import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/*
 * Vite 8 build configuration.
 *
 * NOTE: Vite 8 uses Rolldown (not Rollup) as its bundler.
 * Rolldown requires manualChunks to be a FUNCTION, not an object.
 * The function receives a module `id` (its file path) and returns
 * a chunk name string — or undefined to let Rolldown decide.
 *
 * WHY split vendor chunks?
 *   Each chunk gets a content-hash in its filename (e.g. vendor-react-Abc123.js).
 *   If we only change a component, only that component's chunk hash changes.
 *   The vendor chunks stay the same → users re-use their cached copies.
 *   Without splitting, changing one line causes the entire bundle to re-download.
 */
export default defineConfig({
  plugins: [react()],

  build: {
    // Raise warning threshold — Three.js is ~950KB by design
    chunkSizeWarningLimit: 1000,

    rolldownOptions: {
      output: {
        /*
         * manualChunks(id) — id is the absolute file path of each module.
         * Return a string to assign that module to a named chunk.
         * Return undefined to let Rolldown handle it automatically.
         */
        manualChunks(id) {
          if (id.includes("node_modules/react/") ||
              id.includes("node_modules/react-dom/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/react-router-dom/") ||
              id.includes("node_modules/@remix-run/")) {
            return "vendor-router";
          }
          if (id.includes("node_modules/framer-motion/")) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/three/") ||
              id.includes("node_modules/@react-three/")) {
            return "vendor-three";
          }
        },
      },
    },
  },
});
