const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 3001);
const ROOT = __dirname;

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendJson(res, status, obj) {
  send(res, status, { "Content-Type": "application/json; charset=utf-8" }, JSON.stringify(obj));
}

function base64(s) {
  return Buffer.from(String(s), "utf8").toString("base64");
}

function isHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".html") return "text/html; charset=utf-8";
  if (ext === ".js") return "text/javascript; charset=utf-8";
  if (ext === ".css") return "text/css; charset=utf-8";
  if (ext === ".json") return "application/json; charset=utf-8";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".ico") return "image/x-icon";
  return "application/octet-stream";
}

async function readBody(req, limitBytes = 256 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limitBytes) throw new Error("Payload too large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function handleProxy(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed. Use POST." });
    return;
  }

  let payload;
  try {
    const raw = await readBody(req);
    payload = raw ? JSON.parse(raw) : {};
  } catch (err) {
    sendJson(res, 400, { error: "Invalid JSON body", details: err.message });
    return;
  }

  const targetUrl = payload?.url;
  const username = payload?.username ?? "";
  const password = payload?.password ?? "";

  if (!targetUrl || !isHttpUrl(targetUrl)) {
    sendJson(res, 400, { error: "Invalid or missing 'url' (must be http/https)." });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const upstream = await fetch(targetUrl, {
      method: "GET",
      headers: {
        Authorization: `Basic ${base64(`${username}:${password}`)}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    const text = await upstream.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }

    if (!upstream.ok) {
      sendJson(res, upstream.status, {
        error: "Upstream request failed",
        status: upstream.status,
        statusText: upstream.statusText,
        body: json ?? text,
      });
      return;
    }

    send(res, 200, { "Content-Type": "application/json; charset=utf-8" }, text || "null");
  } catch (err) {
    const isAbort = err?.name === "AbortError";
    sendJson(res, 502, { error: isAbort ? "Upstream timeout" : "Proxy error", details: err?.message || String(err) });
  } finally {
    clearTimeout(timeout);
  }
}

function safeResolvePublicPath(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const rel = clean === "/" ? "/index.html" : clean;
  const resolved = path.join(ROOT, rel);
  if (!resolved.startsWith(ROOT)) return null;
  return resolved;
}

function tryServeStatic(req, res) {
  const filePath = safeResolvePublicPath(req.url || "/");
  if (!filePath) return false;

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) return false;
  const data = fs.readFileSync(filePath);
  send(res, 200, { "Content-Type": contentTypeFor(filePath), "Cache-Control": "no-store" }, data);
  return true;
}

const server = http.createServer(async (req, res) => {
  try {
    if ((req.url || "").startsWith("/api/proxy")) {
      await handleProxy(req, res);
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      send(res, 405, { "Content-Type": "text/plain; charset=utf-8" }, "Method not allowed");
      return;
    }

    if (tryServeStatic(req, res)) return;

    // SPA fallback
    const indexPath = path.join(ROOT, "index.html");
    const data = fs.readFileSync(indexPath);
    send(res, 200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }, data);
  } catch (err) {
    sendJson(res, 500, { error: "Server error", details: err?.message || String(err) });
  }
});

server.listen(PORT, () => {
  console.log(`vboy server running at http://localhost:${PORT}`);
  console.log("Proxy endpoint: POST /api/proxy  { url, username, password }");
});
