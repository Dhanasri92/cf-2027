// Local static server that applies vercel.json headers (incl. CSP) and cleanUrls.
// Run: node tools/serve.mjs [port]
import { createServer } from "node:http";
import { readFileSync, readFile, existsSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const port = +process.argv[2] || 5174;
const cfg = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webp": "image/webp", ".svg": "image/svg+xml", ".json": "application/json" };
const match = (src) => new RegExp("^" + src.replace(/\(\.\*\)/g, "(.*)") + "$");

createServer((req, res) => {
  const p = decodeURIComponent(req.url.split("?")[0]);
  for (const h of cfg.headers || []) if (match(h.source).test(p)) for (const kv of h.headers) res.setHeader(kv.key, kv.value);
  let f = join(root, p.endsWith("/") ? p + "index.html" : p);
  if (!f.startsWith(root) || /[\\/]\.|[\\/](src|tools)[\\/]/.test(f.slice(root.length))) { res.writeHead(404); return res.end(); }
  if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
  readFile(f, (err, buf) => {
    if (err) { res.writeHead(404); return res.end("not found"); }
    res.setHeader("Content-Type", types[extname(f)] || "application/octet-stream");
    res.end(buf);
  });
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
