import { afterEach, describe, expect, it, vi } from "vitest";
import { API_URL } from "@/lib/constants";
import { GET, POST } from "./[...path]/route";

type Ctx = { params: { path: string[] } };
const ctx = (path: string[]): Ctx => ({ params: { path } });

function request(path: string, init?: RequestInit) {
  return new Request(`http://localhost:3000${path}`, init);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("BFF catch-all proxy", () => {
  it("forwards method, path, query, auth and body to the API", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), {
        status: 201,
        headers: { "content-type": "application/json" },
      }));

    const res = await POST(
      request("/api/groups/g1/expenses?limit=5", {
        method: "POST",
        headers: {
          authorization: "Bearer token-123",
          "content-type": "application/json",
          "idempotency-key": "idem-1",
        },
        body: JSON.stringify({ title: "Dinner" }),
      }),
      ctx(["groups", "g1", "expenses"])
    );

    expect(res.status).toBe(201);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API_URL}/groups/g1/expenses?limit=5`);
    expect(init?.method).toBe("POST");
    const headers = init?.headers as Headers;
    expect(headers.get("authorization")).toBe("Bearer token-123");
    expect(headers.get("idempotency-key")).toBe("idem-1");
    expect(headers.get("content-type")).toBe("application/json");
    expect(init?.body).toBeInstanceOf(ArrayBuffer);
  });

  it("does not send a body for GET", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("[]", { status: 200 }));

    await GET(request("/api/groups"), ctx(["groups"]));

    const [, init] = fetchMock.mock.calls[0];
    expect(init?.body).toBeUndefined();
  });

  it("returns 204 with a null body", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 204 })
    );

    const res = await GET(request("/api/groups/g1"), ctx(["groups", "g1"]));
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
  });

  it("returns 502 UPSTREAM when the API is unreachable", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("ECONNREFUSED"));

    const res = await GET(request("/api/groups"), ctx(["groups"]));
    expect(res.status).toBe(502);
    const body = (await res.json()) as { code: string };
    expect(body.code).toBe("UPSTREAM");
  });
});
