export async function onRequestGet(context) {
  const { env } = context;

  if (!env.COUNTER) {
    return Response.json({ count: 0, note: "KV namespace 'COUNTER' not bound" });
  }

  const count = parseInt(await env.COUNTER.get("hits") || "0", 10);
  return Response.json({ count });
}

export async function onRequestPost(context) {
  const { env } = context;

  if (!env.COUNTER) {
    return Response.json({ count: 0, note: "KV namespace 'COUNTER' not bound" }, { status: 501 });
  }

  const current = parseInt(await env.COUNTER.get("hits") || "0", 10);
  const next = current + 1;
  await env.COUNTER.put("hits", String(next));

  return Response.json({ count: next });
}
