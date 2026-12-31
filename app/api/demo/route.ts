import { NextResponse } from "next/server";
import * as z from "zod";
import { demoSchema } from "@/lib/demo-schema";
import { env } from "@/lib/env";

const SPLITFORMS_ENDPOINT = "https://splitforms.com/api/submit";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Refresh the page and try again." },
      { status: 400 },
    );
  }

  const parsed = demoSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    const fieldErrors: Partial<Record<"email" | "phone" | "query", string>> = {};
    if (flat.email?.[0]) fieldErrors.email = flat.email[0];
    if (flat.phone?.[0]) fieldErrors.phone = flat.phone[0];
    if (flat.query?.[0]) fieldErrors.query = flat.query[0];
    return NextResponse.json(
      {
        error: "Check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { email, phone, query } = parsed.data;
  const payload: Record<string, string> = {
    access_key: env.SPLITFORMS_ACCESS_KEY,
    email,
    query,
  };
  if (phone) {
    payload.phone = phone;
  }

  try {
    const upstream = await fetch(SPLITFORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    // SplitForms can answer 200 without accepting the message, so the body decides.
    const result = (await upstream.json().catch(() => null)) as {
      success?: boolean;
      code?: string;
    } | null;

    if (!upstream.ok || result?.success !== true) {
      console.error("SplitForms rejected a demo request", {
        status: upstream.status,
        code: result?.code,
      });
      return NextResponse.json(
        {
          error:
            "We could not submit your request right now. Please try again in a moment.",
        },
        { status: upstream.status === 429 ? 429 : 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Could not reach SplitForms", error);
    return NextResponse.json(
      {
        error:
          "Could not reach the submission service. Check your connection and try again.",
      },
      { status: 502 },
    );
  }
}
