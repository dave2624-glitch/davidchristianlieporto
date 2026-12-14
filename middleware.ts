import { NextResponse, type NextRequest } from "next/server";
import { checkRateLimit, isAllowedCorsOrigin } from "@/lib/security";

const RATE_LIMIT_REQUESTS = 20;
const RATE_LIMIT_WINDOW_MS = 60_000;

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function applyCorsHeaders(headers: Headers, origin: string | null): void {
  if (!origin) return;
  headers.set("Access-Control-Allow-Origin", origin);
  headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type");
  headers.set("Access-Control-Max-Age", "86400");
  headers.set("Vary", "Origin");
}

function applyRateLimitHeaders(
  headers: Headers,
  result: ReturnType<typeof checkRateLimit>,
): void {
  headers.set("X-RateLimit-Limit", String(result.limit));
  headers.set("X-RateLimit-Remaining", String(result.remaining));
  headers.set("X-RateLimit-Reset", String(Math.ceil(result.resetAt / 1000)));
}

/** Enforce strict CORS and rate limiting on all API routes. */
export function middleware(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!isAllowedCorsOrigin(origin, request.nextUrl.origin)) {
    return NextResponse.json(
      { error: "Origin not allowed by CORS policy." },
      { status: 403 },
    );
  }

  if (request.method === "OPTIONS") {
    const preflightHeaders = new Headers();
    applyCorsHeaders(preflightHeaders, origin);
    return new NextResponse(null, { status: 204, headers: preflightHeaders });
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(
    `${clientIp}:${request.nextUrl.pathname}`,
    RATE_LIMIT_REQUESTS,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!rateLimit.allowed) {
    const limitedHeaders = new Headers({
      "Retry-After": String(rateLimit.retryAfterSeconds),
    });
    applyCorsHeaders(limitedHeaders, origin);
    applyRateLimitHeaders(limitedHeaders, rateLimit);
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: limitedHeaders },
    );
  }

  const response = NextResponse.next();
  applyCorsHeaders(response.headers, origin);
  applyRateLimitHeaders(response.headers, rateLimit);
  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
