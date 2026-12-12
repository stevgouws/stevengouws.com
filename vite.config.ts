import { resolve } from "node:path";
import { defineConfig, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const pages = {
  home: "index.html",
  cv: "cv/index.html",
  typography: "typography/index.html",
};

export default defineConfig({
  plugins: [react(), tailwindcss(), servePagesWithoutTrailingSlash()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, file]) => [
          name,
          resolve(import.meta.dirname, file),
        ])
      ),
    },
  },
});

/**
 * Serves `/cv` as `/cv/` locally, the same as Vercel does in production.
 * Vite's dev and preview servers only find `cv/index.html` with the slash.
 */
function servePagesWithoutTrailingSlash(): Plugin {
  const pagePaths = Object.values(pages)
    .filter((file) => file !== "index.html")
    .map((file) => `/${file.replace(/\/index\.html$/, "")}`);

  const addTrailingSlash: Connect.NextHandleFunction = (req, _res, next) => {
    const [path, query = ""] = (req.url ?? "").split("?");
    if (!pagePaths.includes(path)) return next();
    req.url = `${path}/${query ? `?${query}` : ""}`;
    next();
  };

  return {
    name: "serve-pages-without-trailing-slash",
    configureServer(server) {
      server.middlewares.use(addTrailingSlash);
    },
    configurePreviewServer(server) {
      server.middlewares.use(addTrailingSlash);
    },
  };
}
