import { afterEach, describe, expect, it, vi } from "vitest";
import { demoSchema } from "./demo-schema";

const originalKey = process.env.SPLITFORMS_ACCESS_KEY;
const originalSkip = process.env.SKIP_ENV_VALIDATION;
const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

async function loadRoute(accessKey = "test-secret-key") {
  vi.resetModules();
  process.env.SPLITFORMS_ACCESS_KEY = accessKey;
  delete process.env.SKIP_ENV_VALIDATION;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  const mod = await import("../app/api/demo/route");
  return mod.POST;
}

afterEach(() => {
  if (originalKey === undefined) delete process.env.SPLITFORMS_ACCESS_KEY;
  else process.env.SPLITFORMS_ACCESS_KEY = originalKey;

  if (originalSkip === undefined) delete process.env.SKIP_ENV_VALIDATION;
  else process.env.SKIP_ENV_VALIDATION = originalSkip;

  if (originalSiteUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;

  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("demoSchema", () => {
  it("accepts a valid email, optional blank phone, and query", () => {
    const result = demoSchema.safeParse({
      email: "  ops@example.com ",
      phone: "  ",
      query: "We have two weighbridges running offline over LAN with existing IP cameras.",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("ops@example.com");
      expect(result.data.phone).toBe("");
    }
  });

  it("rejects an invalid email", () => {
    const result = demoSchema.safeParse({
      email: "not-an-email",
      phone: "",
      query: "Need a 4-hour deck pilot quote for our site.",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a malformed non-empty phone number", () => {
    const result = demoSchema.safeParse({
      email: "ops@example.com",
      phone: "abc",
      query: "Need a 4-hour deck pilot quote for our site.",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a too-short query", () => {
    const result = demoSchema.safeParse({
      email: "ops@example.com",
      phone: "+91 98765 43210",
      query: "hi",
    });
    expect(result.success).toBe(false);
  });
});

describe("env validation (@t3-oss/env-nextjs)", () => {
  it("throws when SPLITFORMS_ACCESS_KEY is missing and SKIP_ENV_VALIDATION is unset", async () => {
    vi.resetModules();
    delete process.env.SPLITFORMS_ACCESS_KEY;
    delete process.env.SKIP_ENV_VALIDATION;
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(import("./env")).rejects.toThrow("Invalid environment variables");
    expect(errorSpy).toHaveBeenCalled();
  });

  it("skips validation when SKIP_ENV_VALIDATION is true", async () => {
    vi.resetModules();
    delete process.env.SPLITFORMS_ACCESS_KEY;
    process.env.SKIP_ENV_VALIDATION = "true";

    await expect(import("./env")).resolves.toHaveProperty("env");
  });

  it("rejects malformed NEXT_PUBLIC_SITE_URL", async () => {
    vi.resetModules();
    process.env.SPLITFORMS_ACCESS_KEY = "test-key";
    delete process.env.SKIP_ENV_VALIDATION;
    process.env.NEXT_PUBLIC_SITE_URL = "not-a-valid-url";
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(import("./env")).rejects.toThrow("Invalid environment variables");
    expect(errorSpy).toHaveBeenCalled();
  });

  it("requires an http(s) NEXT_PUBLIC_SITE_URL in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    process.env.SPLITFORMS_ACCESS_KEY = "test-key";
    delete process.env.SKIP_ENV_VALIDATION;
    vi.spyOn(console, "error").mockImplementation(() => {});

    vi.resetModules();
    delete process.env.NEXT_PUBLIC_SITE_URL;
    await expect(import("./env")).rejects.toThrow("Invalid environment variables");

    vi.resetModules();
    process.env.NEXT_PUBLIC_SITE_URL = "ftp://example.com";
    await expect(import("./env")).rejects.toThrow("Invalid environment variables");

    vi.resetModules();
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    await expect(import("./env")).resolves.toHaveProperty("env");
  });

  it("strips trailing slashes in getSiteUrl", async () => {
    vi.resetModules();
    process.env.SPLITFORMS_ACCESS_KEY = "test-key";
    delete process.env.SKIP_ENV_VALIDATION;
    const { getSiteUrl } = await import("./site");
    expect(getSiteUrl("https://example.com///")).toBe("https://example.com");
    expect(getSiteUrl(undefined)).toBe("http://localhost:3000");
  });
});

function validRequest() {
  return new Request("http://localhost:3000/api/demo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "ops@example.com",
      phone: "+91 98765 43210",
      query: "Multi-bridge LAN setup inquiry for three plants.",
    }),
  });
}

describe("POST /api/demo", () => {
  it("returns 400 on invalid JSON", async () => {
    const POST = await loadRoute("test-key");
    const req = new Request("http://localhost:3000/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("returns 400 with fieldErrors when schema validation fails", async () => {
    const POST = await loadRoute("test-key");
    const req = new Request("http://localhost:3000/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "bad", phone: "", query: "short" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = (await res.json()) as { fieldErrors: Record<string, string> };
    expect(json.fieldErrors.email).toBeTruthy();
    expect(json.fieldErrors.query).toBeTruthy();
  });

  it("forwards valid payload with access_key and omits blank phone", async () => {
    const POST = await loadRoute("test-secret-key");
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));

    const req = new Request("http://localhost:3000/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "ops@example.com",
        phone: "",
        query: "Single weighbridge offline setup with existing IP cameras.",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://splitforms.com/api/submit");
    const sent = JSON.parse(String(init?.body)) as Record<string, string>;
    expect(sent).toEqual({
      access_key: "test-secret-key",
      email: "ops@example.com",
      query: "Single weighbridge offline setup with existing IP cameras.",
    });
    expect("phone" in sent).toBe(false);
  });

  it.each([
    { name: "500", response: () => new Response("err", { status: 500 }), expected: 502 },
    {
      name: "401",
      response: () => Response.json({ success: false, code: "bad_key" }, { status: 401 }),
      expected: 502,
    },
    {
      name: "429",
      response: () => Response.json({ success: false, code: "rate_limited" }, { status: 429 }),
      expected: 429,
    },
    { name: "200 with success: false", response: () => Response.json({ success: false }), expected: 502 },
    { name: "200 without JSON", response: () => new Response("<html></html>"), expected: 502 },
  ])("returns $expected and logs when SplitForms answers $name", async ({ response, expected }) => {
    const POST = await loadRoute("test-secret-key");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(response());
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await POST(validRequest());

    expect(res.status).toBe(expected);
    expect(errorSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.stringify(errorSpy.mock.calls);
    expect(logged).not.toContain("test-secret-key");
    expect(logged).not.toContain("ops@example.com");
  });

  it("returns 502 and logs when SplitForms cannot be reached", async () => {
    const POST = await loadRoute("test-secret-key");
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new DOMException("timed out", "TimeoutError"));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await POST(validRequest());

    expect(res.status).toBe(502);
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });
});
