// Vitest global setup: renders pages the way the build does, in plain Node, apart from the tests.
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

export const urls = ["/", "/about-us", "/services", "/our-fleet-2", "/portfolio", "/contact", "/hse", "/ese", "/rep", "/srp", "/ds", "/page-not-found"];

export default async function setup({ provide }) {
  const server = await createServer({
    configFile: false,
    plugins: [react()],
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
    logLevel: "error",
  });
  try {
    const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
    const pages = {};
    for (const url of urls) pages[url] = await render(url);
    provide("prerendered", pages);
  } finally {
    await server.close();
  }
}
