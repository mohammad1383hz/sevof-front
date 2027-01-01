// Runs after `vite build`: draws the public pages and writes them into build/, so search engines, link previews and
// slow phones get a finished page. The same file still serves every other address; index.html empties it there.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const out = process.argv[2] ?? "build";

// The few browser objects the app looks at while it loads.
const noop = () => {};
const storage = { getItem: () => null, setItem: noop, removeItem: noop };
const element = { dataset: {}, style: {}, setAttribute: noop };
Object.assign(globalThis, {
  window: globalThis,
  location: { pathname: "/", search: "", hash: "", href: "http://localhost/" },
  history: {},
  document: { documentElement: element, querySelector: () => null },
  localStorage: storage,
  sessionStorage: storage,
  addEventListener: noop,
  matchMedia: () => ({ matches: false, addEventListener: noop }),
  getComputedStyle: () => ({ getPropertyValue: () => "" }),
});

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: "custom", logLevel: "error" });

try {
  const { PAGES, render } = await server.ssrLoadModule("/src/prerender.tsx");
  const shell = readFileSync(`${out}/index.html`, "utf8");

  for (const path of Object.keys(PAGES)) {
    const { title, description, html } = render(path);
    const page = shell
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, (_, start) => start + escape(description))
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + escape(title))
      .replace(/(<meta property="og:url" content="[^"]*?)\/?"/, (_, start) => `${start}${path}"`)
      .replace(/<div id="root">.*?<\/span><\/div><\/div>/s, () => `<div id="root">${html}</div>`)
      .replace("<html ", `<html data-page="${path}" `);
    if (!page.includes(`<html data-page="${path}"`) || page.includes("boot-loader\" aria-hidden=\"true\"><span></span></div></div>")) throw new Error("index.html changed: the #root placeholder was not found");
    writeFileSync(`${out}/${path === "/" ? "index" : path.slice(1)}.html`, page);
    console.log(`prerendered ${path} (${Math.round(page.length / 1024)} kB)`);
  }
} finally {
  await server.close();
}
process.exit(0);
