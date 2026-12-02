import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const configuredApiBaseUrl = env.VITE_API_BASE_URL?.trim();
  const apiBaseUrl = configuredApiBaseUrl
    ? new URL(configuredApiBaseUrl)
    : undefined;
  const apiPrefix = apiBaseUrl?.pathname.replace(/\/$/, "") ?? "";

  return {
    plugins: [tailwindcss(), react()],
    server: {
      proxy: apiBaseUrl
        ? {
            "/api": {
              target: apiBaseUrl.origin,
              changeOrigin: true,
              rewrite: (path) => `${apiPrefix}${path.slice("/api".length)}`,
            },
          }
        : undefined,
    },
  };
});
