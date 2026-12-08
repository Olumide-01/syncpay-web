import { API_URL } from "@/lib/constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Same-origin BFF proxy for the SyncPay API.
 *
 * The browser client (`src/lib/api.ts`) always calls `/api/<path>` on its own
 * origin. The handful of routes with bespoke server logic live in sibling
 * static folders (`health`, `expenses`, `auth/login`, `invites/redeem`); Next
 * gives those precedence over this dynamic catch-all. Everything else — groups,
 * settlements, treasury, anchors, history, uploads, `/me` — is a transparent
 * passthrough to `${API_URL}/<path>`.
 *
 * It forwards method, query string, body (including multipart boundaries), and
 * the `Authorization` / `Idempotency-Key` headers so the backend contract is
 * unchanged. It never forwards cookies; auth is Bearer-only.
 */

/** Headers that must not be copied between the two hops. */
const HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "host",
  "content-length",
]);

function targetUrl(path: string[], request: Request): string {
  const base = API_URL.replace(/\/+$/, "");
  const suffix = path.map((segment) => encodeURIComponent(segment)).join("/");
  const { search } = new URL(request.url);
  return `${base}/${suffix}${search}`;
}

function copyHeaders(source: Headers): Headers {
  const headers = new Headers();
  source.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) headers.set(key, value);
  });
  return headers;
}

async function proxy(request: Request, path: string[]): Promise<Response> {
  const method = request.method.toUpperCase();
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl(path, request), {
      method,
      headers: copyHeaders(request.headers),
      body,
      redirect: "manual",
      cache: "no-store",
    });
  } catch {
    return Response.json(
      { error: "Upstream API is unreachable", code: "UPSTREAM" },
      { status: 502 }
    );
  }

  const payload =
    upstream.status === 204 || method === "HEAD"
      ? null
      : await upstream.arrayBuffer();

  return new Response(payload, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: copyHeaders(upstream.headers),
  });
}

type RouteContext = { params: { path: string[] } };

export function GET(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function HEAD(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function POST(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function PUT(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function PATCH(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function DELETE(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}

export function OPTIONS(request: Request, context: RouteContext) {
  return proxy(request, context.params.path);
}
