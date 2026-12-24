// Runs after `vite build`: writes a real HTML file for every page, so Google, Bing and AI crawlers
// see that page's own title, description, canonical, schema and content without running JavaScript.
//   dist/index.html                      -> /
//   dist/services/window-cleaning.html   -> /services/window-cleaning   (vercel.json cleanUrls)
//   dist/404.html                        -> any unknown address, served with a real 404 status
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const { STATS } = await import(pathToFileURL(path.join(root, "src", "data", "siteStats.js")).href);
const fill = text => text.replaceAll("%FAMILIES%", STATS.families).replaceAll("%REVIEWS%", STATS.reviews);
const template = fill(fs.readFileSync(path.join(dist, "index.html"), "utf8"));
const llms = path.join(dist, "llms.txt");
fs.writeFileSync(llms, fill(fs.readFileSync(llms, "utf8")));
const { render } = await import(pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href);
const { SERVICES, DOMAIN } = await import(pathToFileURL(path.join(root, "src", "data", "siteData.js")).href);

const { CITY_PAGES } = await import(pathToFileURL(path.join(root, "src", "data", "cityPages.js")).href);

const routes = ["/", "/holiday-giveaway", "/privacy-policy", ...SERVICES.map(s => `/services/${s.slug}`),
  ...Object.values(CITY_PAGES).flatMap(({ base, cities }) => cities.map(c => `${base}/${c.slug}`))];

// The sitemap lists every page except the giveaway, and nothing else.
const sitemap = [...fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(DOMAIN, ""));
const wrong = [...routes.filter(r => r !== "/holiday-giveaway" && !sitemap.includes(r)), ...sitemap.filter(r => !routes.includes(r))];
if (wrong.length) throw new Error(`public/sitemap.xml doesn't match the pages: ${wrong.join(", ")}`);

const attr = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function setTag(html, re, value) {
  if (!re.test(html)) throw new Error(`Template is missing ${re}`);
  return html.replace(re, (_, a, b) => `${a}${attr(value)}${b}`);
}

function page(route) {
  const { html, seo } = render(route);
  if (!html.trim()) throw new Error(`${route} rendered nothing`);
  let out = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (seo) {
    const url = `${DOMAIN}${seo.path}`;
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${attr(seo.title)}</title>`);
    out = setTag(out, /(<meta name="description" content=")[^"]*(")/, seo.description);
    out = setTag(out, /(<link rel="canonical" href=")[^"]*(")/, url);
    out = setTag(out, /(<meta property="og:url" content=")[^"]*(")/, url);
    out = setTag(out, /(<meta property="og:title" content=")[^"]*(")/, seo.title);
    out = setTag(out, /(<meta property="og:description" content=")[^"]*(")/, seo.description);
    out = setTag(out, /(<meta name="twitter:title" content=")[^"]*(")/, seo.title);
    out = setTag(out, /(<meta name="twitter:description" content=")[^"]*(")/, seo.description);
    if (seo.schema) {
      const json = JSON.stringify(seo.schema).replace(/</g, "\\u003c");
      out = out.replace("</head>", `  <script type="application/ld+json" id="page-schema">${json}</script>\n  </head>`);
    }
  }
  return out;
}

for (const route of routes) {
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(route));
  console.log(`prerendered ${route}`);
}

// Unknown addresses: a real 404 for search engines; people still land on the homepage (the app redirects them).
const notFound = template
  .replace(/<link rel="canonical"[^>]*>\s*/, "")
  .replace("<title>", '<meta name="robots" content="noindex" />\n    <title>');
fs.writeFileSync(path.join(dist, "404.html"), notFound);
console.log("wrote 404.html");
