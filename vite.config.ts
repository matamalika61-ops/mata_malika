import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { portal } from "./portal.mjs";
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
  plugins: [
    react(),
    { name: "local-portal", configureServer(server) {
      server.middlewares.use("/api", portal);
    } },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
