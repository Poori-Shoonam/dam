export const config = {
  runtime: "edge",
};

export default async function handler(req) {
  const url = new URL(req.url);

  if (url.pathname === "/tg-hook") {
    const target = url.searchParams.get("target") || "";
    if (!target.startsWith("https://")) {
      return new Response("Invalid target", { status: 400 });
    }
    const headers = new Headers(req.headers);
    headers.delete("host");
    return fetch(target, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : await req.blob(),
    });
  }

  if (!url.pathname.startsWith("/bot")) {
    return new Response("Telegram Proxy Ready", { status: 200 });
  }

  const targetUrl = "https://api.telegram.org" + url.pathname + url.search;
  const headers = new Headers(req.headers);
  headers.delete("host");

  return fetch(targetUrl, {
    method: req.method,
    headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : await req.blob(),
  });
}
