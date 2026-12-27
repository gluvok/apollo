import { NextResponse } from "next/server";
import { demoSchema } from "@/lib/demo-schema";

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
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fieldErrors)) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const accessKey = process.env.SPLITFORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return NextResponse.json(
      {
        error:
          "Demo form is not configured yet. Set SPLITFORMS_ACCESS_KEY on the server and retry.",
      },
      { status: 503 },
    );
  }

  const { email, phone, query } = parsed.data;
  const payload: Record<string, string> = {
    access_key: accessKey,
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

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            "We could not submit your request right now. Please try again in a moment.",
        },
        { status: upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Could not reach the submission service. Check your connection and try again.",
      },
      { status: 502 },
    );
  }
}
