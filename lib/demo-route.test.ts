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

  it("strips trailing slashes in getSiteUrl", async () => {
    vi.resetModules();
    process.env.SPLITFORMS_ACCESS_KEY = "test-key";
    delete process.env.SKIP_ENV_VALIDATION;
    const { getSiteUrl } = await import("./site");
    expect(getSiteUrl("https://example.com///")).toBe("https://example.com");
    expect(getSiteUrl(undefined)).toBe("http://localhost:3000");
  });
});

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
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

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

  it("returns 502 when upstream SplitForms fails with 500", async () => {
    const POST = await loadRoute("test-secret-key");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("err", { status: 500 }));

    const req = new Request("http://localhost:3000/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "ops@example.com",
        phone: "+91 98765 43210",
        query: "Multi-bridge LAN setup inquiry for three plants.",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(502);
  });
});
