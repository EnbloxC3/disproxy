const DISCORD_ORIGIN = "https://discord.com";

export default {
  async fetch(request, _, __) {
    const incomingUrl = new URL(request.url);
    if (incomingUrl.pathname === "/" && request.method === "GET") {
      return new Response(
        `DisProxy is a smol proxy for Discord, you can use it like Discord!\n` +
          `* Replace "discord.com" with "disproxy.yourworker.workers.dev" in the URL`,
        {
          headers: {
            "Content-Type": "text/plain",
          },
        },
      );
    }
    const targetUrl = new URL(
      incomingUrl.pathname + incomingUrl.search,
      DISCORD_ORIGIN,
    );
    const headers = new Headers(request.headers);
    headers.delete("host");
    const upstreamRequest = new Request(targetUrl, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
      redirect: "follow",
    });
    try {
      return await fetch(upstreamRequest);
    } catch (error) {
      return new Response("Bad Gateway", {
        status: 502,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }
  },
};
