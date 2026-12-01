import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true, // fail instead of silently using another port
    proxy: {
      // Browser calls /api/... on 5173, Vite forwards to the Express server
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});