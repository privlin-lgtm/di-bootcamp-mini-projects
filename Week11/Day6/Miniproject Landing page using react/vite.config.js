import react from "@vitejs/plugin-react";
import { defineConfig, transformWithOxc } from "vite";

const javascriptAsJsx = {
  name: "javascript-as-jsx",
  enforce: "pre",
  async transform(code, id) {
    const filePath = id.split("?")[0];

    if (!filePath.endsWith(".js") || filePath.includes("/node_modules/")) {
      return null;
    }

    return transformWithOxc(code, id, {
      lang: "jsx",
      jsx: { runtime: "automatic" },
    });
  },
};

export default defineConfig({
  plugins: [javascriptAsJsx, react()],
});