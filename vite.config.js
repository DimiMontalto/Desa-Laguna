import { nitro } from "nitro/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [tanstackStart({ srcDirectory: "src" }), nitro({ preset: "vercel" }), react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
});
