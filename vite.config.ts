import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,
  },
  build: {
    target: ["es2020", "chrome87", "edge88", "firefox78", "safari14"],
  },
  plugins: [react(), viteSingleFile()],
});
