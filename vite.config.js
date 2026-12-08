import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/CASO-GAS/",
  plugins: [react()],
  server: {
    strictPort: true,
  },
});
