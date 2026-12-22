import { NextResponse } from "next/server";
import { deliverEnquiry, enquirySchema } from "@/lib/enquiry-delivery";

/** Simple per-instance sliding window rate limiter (polite abuse safeguard). */
const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (recentSubmissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    recentSubmissions.set(ip, list);
    return true;
  }
  list.push(now);
  recentSubmissions.set(ip, list);
  return false;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many consultation requests from this address. Please wait a minute and try again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Honeypot check: ignore automated spam quietly without triggering delivery
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_REJECTED",
        message: "Submission could not be verified.",
      },
      { status: 400 },
    );
  }

  const result = await deliverEnquiry(parsed.data);
  if (!result.ok) {
    const status = result.code === "DELIVERY_UNCONFIGURED" ? 503 : 502;
    return NextResponse.json(
      {
        ok: false,
        code: result.code,
        message: result.message,
      },
      { status },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      transport: result.transport,
      referenceId: result.referenceId,
      message: "Thank you. Your consultation request has been delivered to our team.",
    },
    { status: 200 },
  );
}
