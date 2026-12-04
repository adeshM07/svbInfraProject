// Runs after the build: writes one HTML file per address, plus 404.html and sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, process.env.OUT_DIR || "dist");
const server = path.join(root, "dist-server/entry-server.js");
const site = await import(pathToFileURL(server).href);

const template = fs
  .readFileSync(path.join(dist, "index.html"), "utf8")
  // each page brings its own title and description
  .replace(/\s*<title data-fallback>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta\s+data-fallback[\s\S]*?\/>/, "");

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SVB Infra Projects",
  url: site.SITE_URL,
  email: site.email.address,
  telephone: site.phones.map((phone) => `+91${phone.display}`),
  sameAs: Object.values(site.socials),
};
const jsonLd = `<script type="application/ld+json">${JSON.stringify(business).replace(/</g, "\\u003c")}</script>`;

// React puts <title>, <meta> and <link> first in its output; they belong in <head>.
const leadingTags = /^(?:<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>)+/;

async function page(url, file) {
  const html = await site.render(url);
  const head = html.match(leadingTags)?.[0] ?? "";
  if (!head.includes("<title>")) throw new Error(`${url}: no title in the output`);
  const output = template
    .replace("</head>", () => `    ${head}\n    ${jsonLd}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html.slice(head.length)}</div>`);
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), output);
}

const mainPaths = [...site.pages, ...site.services.map((service) => service.path)];
const allPaths = [...mainPaths, ...site.aliases, ...Object.keys(site.serviceAliases)];

for (const url of allPaths) await page(url, url === "/" ? "index.html" : `${url.slice(1)}.html`);
await page("/page-not-found", "404.html");

const today = new Date().toISOString().slice(0, 10);
const entries = mainPaths
  .map((url) => `  <url>\n    <loc>${site.SITE_URL}${url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);

console.log(`prerendered ${allPaths.length} pages and 404.html; sitemap has ${mainPaths.length} addresses`);
