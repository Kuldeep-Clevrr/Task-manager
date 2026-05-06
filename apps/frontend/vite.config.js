import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    allowedHosts: [".up.railway.app"]
  },
  preview: {
    allowedHosts: [".up.railway.app"]
  }
});
