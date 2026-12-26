import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { portal } from "./portal.mjs";
import { sections } from "./src/routes";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
  plugins: [
    react(),
    {
      name: "github-pages-routes",
      apply: "build",
      writeBundle(options) {
        const root = options.dir || "dist";
        const html = readFileSync(path.join(root, "index.html"), "utf8");
        for (const page of sections) {
          if (page.key === "home") continue;
          const dir = path.join(root, page.key);
          mkdirSync(dir, {recursive:true});
          writeFileSync(path.join(dir,"index.html"), html.replace(
            /<title>.*?<\/title>/, `<title>${page.name} | Malumela Hydroelectric Project</title>`
          ));
        }
      },
    },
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
