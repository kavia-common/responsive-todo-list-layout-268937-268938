import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite config for the frontend_react container.
 * Uses @vitejs/plugin-react for JSX/TSX transform support.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    host: true
  },
  preview: {
    host: true
  }
});
