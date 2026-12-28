const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { randomBytes } = require("node:crypto");

const root = __dirname;
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/vnd.microsoft.icon", ".vtt": "text/vtt; charset=utf-8" };

http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname === "/ping" && req.method === "POST") {
        req.resume(); res.writeHead(204); return res.end();
    }
    if (url.pathname === "/upload" && req.method === "POST") {
        let size = 0;
        req.on("data", chunk => { size += chunk.length; if (size > 1_000_000) req.destroy(); });
        req.on("end", () => { res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }); res.end(`Received ${size} bytes. Nothing was saved.`); });
        return;
    }
    if (url.pathname === "/map-result" || url.pathname === "/ping-result") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end(url.pathname === "/map-result" ? `Image coordinates: ${url.search.slice(1)}` : "Link opened. If supported, the browser also sent a ping.");
    }
    if (url.pathname === "/nonce-example") {
        const nonce = randomBytes(16).toString("base64");
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; img-src 'self'; base-uri 'none'`, "Cache-Control": "no-store" });
        return res.end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Nonce example</title><link rel="icon" href="/favicon.ico"><p id="result">JavaScript has not run.</p><script nonce="${nonce}">document.querySelector('#result').textContent = 'The script ran because its nonce matched the policy.';</script></html>`);
    }
    const filename = path.resolve(root, "." + (url.pathname === "/" ? "/index.html" : url.pathname));
    if (!filename.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
    fs.readFile(filename, (error, data) => {
        if (error) { res.writeHead(404); return res.end("Not found"); }
        res.writeHead(200, { "Content-Type": mime[path.extname(filename)] || "application/octet-stream" });
        res.end(data);
    });
}).listen(8000, "127.0.0.1", () => console.log("Open http://localhost:8000/"));