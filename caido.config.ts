import path from "path";

import { defineConfig } from "@caido-community/dev";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";

const id = "panes";
export default defineConfig({
  id,
  name: "Panes",
  description: "Custom view modes for HTTP requests and responses",
  version: "1.0.4",
  author: {
    name: "Caido Labs Inc.",
    email: "dev@caido.io",
    url: "https://caido.io",
  },
  plugins: [
    {
      kind: "backend",
      id: "panes-backend",
      root: "packages/backend",
    },
    {
      kind: "frontend",
      id: "panes-frontend",
      root: "packages/frontend",
      backend: {
        id: "panes-backend",
      },
      vite: {
        plugins: [vue(), tailwindcss()],
        build: {
          rollupOptions: {
            external: ["@caido/frontend-sdk", "vue"],
          },
        },
        resolve: {
          alias: [
            {
              find: "@",
              replacement: path.resolve(__dirname, "packages/frontend/src"),
            },
          ],
        },
      },
    },
  ],
});
