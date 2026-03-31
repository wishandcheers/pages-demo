export async function onRequest(context) {
  const { request } = context;
  const cf = request.cf || {};

  return Response.json({
    message: "Hello from Cloudflare Pages Functions!",
    timestamp: new Date().toISOString(),
    request: {
      url: request.url,
      method: request.method,
      userAgent: request.headers.get("user-agent"),
    },
    edge: {
      colo: cf.colo || "unknown",
      country: cf.country || "unknown",
      city: cf.city || "unknown",
      region: cf.region || "unknown",
      timezone: cf.timezone || "unknown",
      httpProtocol: cf.httpProtocol || "unknown",
      tlsVersion: cf.tlsVersion || "unknown",
    },
  });
}
