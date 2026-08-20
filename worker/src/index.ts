const FAQ_ITEMS = [
  {
    id: "what-is-this",
    question: "What is this website?",
    answer:
      "This is a public capability demonstration by CODEAMANI LABS LLC. It is not official VAERS and is not affiliated with CDC or FDA.",
  },
  {
    id: "branches",
    question: "Which reporting branches does the demo show?",
    answer:
      "Public/consumer adverse-event reporting, healthcare-provider adverse-event reporting, and a healthcare-provider vaccine error report with no adverse event.",
  },
  {
    id: "data",
    question: "Is real patient data accepted?",
    answer:
      "No. Only synthetic demo fields are allowed. Do not enter names, identifiers, or clinical details of real people.",
  },
];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data: unknown, init?: ResponseInit): Response {
  return Response.json(data, {
    ...init,
    headers: {
      ...CORS,
      ...(init?.headers ?? {}),
    },
  });
}

export default {
  async fetch(request, env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    const url = new URL(request.url);

    if (url.pathname === "/faq" && request.method === "GET") {
      return json({
        demo: true,
        source: "cloudflare-worker",
        items: FAQ_ITEMS,
      });
    }

    if (url.pathname === "/limit-check" && request.method === "POST") {
      const actor = request.headers.get("x-demo-actor") || "anonymous-reviewer";
      const { success } = await env.SUBMIT_LIMITER.limit({
        key: `submit:${actor}`,
      });
      if (!success) {
        return json(
          {
            ok: false,
            limited: true,
            message: "Demo rate limit reached for this actor (10 checks / 60s / location).",
          },
          { status: 429 },
        );
      }
      return json({
        ok: true,
        limited: false,
        message: "Within demo rate limit.",
      });
    }

    return json({
      ok: true,
      service: "vaers-demo-edge-helper",
      demo: true,
      routes: ["/faq", "/limit-check"],
    });
  },
} satisfies ExportedHandler<Env>;
