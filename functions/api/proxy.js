function json(status, obj, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function isHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

function base64(s) {
  // btoa is available in Workers, but this is tolerant of unicode input
  return btoa(unescape(encodeURIComponent(String(s))));
}

export async function onRequest(context) {
  const { request } = context;

  if (request.method === "OPTIONS") {
    // same-origin calls won't need this, but it's harmless and helps if you ever call from elsewhere
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type",
        "access-control-max-age": "86400",
      },
    });
  }

  if (request.method !== "POST") {
    return json(
      405,
      { error: "Method not allowed. Use POST." },
      { allow: "POST, OPTIONS", "access-control-allow-origin": "*" },
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch (err) {
    return json(400, { error: "Invalid JSON body", details: err?.message || String(err) }, { "access-control-allow-origin": "*" });
  }

  const targetUrl = payload?.url;
  const username = payload?.username ?? "";
  const password = payload?.password ?? "";

  if (!targetUrl || !isHttpUrl(targetUrl)) {
    return json(400, { error: "Invalid or missing 'url' (must be http/https)." }, { "access-control-allow-origin": "*" });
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

    if (!upstream.ok) {
      let body = text;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        // keep as text
      }
      return json(
        upstream.status,
        { error: "Upstream request failed", status: upstream.status, statusText: upstream.statusText, body },
        { "access-control-allow-origin": "*" },
      );
    }

    return new Response(text || "null", {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "access-control-allow-origin": "*",
      },
    });
  } catch (err) {
    const isAbort = err?.name === "AbortError";
    return json(502, { error: isAbort ? "Upstream timeout" : "Proxy error", details: err?.message || String(err) }, { "access-control-allow-origin": "*" });
  } finally {
    clearTimeout(timeout);
  }
}

