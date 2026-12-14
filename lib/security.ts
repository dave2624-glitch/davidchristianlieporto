/**
 * Reusable security utilities for future API routes and form handlers:
 * input sanitization (XSS & SQLi defense-in-depth), strict CORS origin checks,
 * and sliding/fixed-window in-memory rate limiting.
 */

const ALLOWED_URL_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SQL_INJECTION_PATTERN =
  /(--|;|\/\*|\*\/|\b(UNION\s+ALL\s+SELECT|UNION\s+SELECT|DROP\s+TABLE|INSERT\s+INTO|DELETE\s+FROM|UPDATE\s+\w+\s+SET|EXEC\s*\(|OR\s+1\s*=\s*1)\b)/i;

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;",
};

/** Strip control characters, trim, and clamp string length. */
export function sanitizeText(input: unknown, maxLength = 500): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/** Encode HTML metacharacters to prevent XSS when rendering untrusted text. */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"'/]/g, (char) => HTML_ENTITIES[char] ?? char);
}

/** Allow only safe http(s) and mailto URLs (blocks javascript: and data:). */
export function sanitizeUrl(rawUrl: string): string | null {
  const cleaned = sanitizeText(rawUrl, 2048);
  if (!cleaned) return null;
  try {
    const parsed = new URL(cleaned);
    return ALLOWED_URL_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Defense-in-depth check for common SQL injection patterns.
 * Always pair with parameterized queries / prepared statements when querying a DB.
 */
export function hasSqlInjectionPattern(input: string): boolean {
  return SQL_INJECTION_PATTERN.test(input);
}

export type ContactPayloadResult =
  | { ok: true; data: { name: string; email: string; message: string } }
  | { ok: false; error: string };

/** Validate and sanitize contact form payloads against XSS and SQLi vectors. */
export function sanitizeContactPayload(payload: unknown): ContactPayloadResult {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = payload as Record<string, unknown>;
  const rawName = sanitizeText(record.name, 100);
  const rawEmail = sanitizeText(record.email, 254).toLowerCase();
  const rawMessage = sanitizeText(record.message, 2000);

  if (rawName.length < 2) {
    return { ok: false, error: "Name must be at least 2 characters." };
  }
  if (!EMAIL_PATTERN.test(rawEmail)) {
    return { ok: false, error: "Invalid email address." };
  }
  if (rawMessage.length < 5) {
    return { ok: false, error: "Message must be at least 5 characters." };
  }
  if (
    hasSqlInjectionPattern(rawName) ||
    hasSqlInjectionPattern(rawEmail) ||
    hasSqlInjectionPattern(rawMessage)
  ) {
    return { ok: false, error: "Input contains disallowed characters." };
  }

  return {
    ok: true,
    data: {
      name: escapeHtml(rawName),
      email: escapeHtml(rawEmail),
      message: escapeHtml(rawMessage),
    },
  };
}

/** Resolve strict CORS allowlist from configured production and local origins. */
export function getAllowedOrigins(requestOrigin?: string): Set<string> {
  const origins = new Set<string>();

  if (requestOrigin) origins.add(requestOrigin);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try {
      origins.add(new URL(siteUrl).origin);
    } catch {
      // Ignore malformed env value.
    }
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) {
    origins.add(`https://${vercelProd}`);
  }

  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
  }

  return origins;
}

/** Check whether a request Origin header belongs to the strict CORS allowlist. */
export function isAllowedCorsOrigin(origin: string | null, requestOrigin: string): boolean {
  if (!origin) return true;
  return getAllowedOrigins(requestOrigin).has(origin);
}

type RateLimitEntry = { count: number; resetAt: number };

const RATE_LIMIT_MAX_ENTRIES = 5000;
const rateLimitStore = new Map<string, RateLimitEntry>();

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
};

/**
 * Fixed-window per-IP rate limiter for API routes and form endpoints.
 * Note: in-memory state is per serverless/edge instance; pair with Vercel WAF
 * or a shared store (e.g. Redis) if strict global limits across regions are needed.
 */
export function checkRateLimit(
  clientKey: string,
  limit = 20,
  windowMs = 60_000,
): RateLimitResult {
  const now = Date.now();

  if (rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) {
    for (const [key, entry] of rateLimitStore) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
    if (rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey) rateLimitStore.delete(oldestKey);
    }
  }

  const current = rateLimitStore.get(clientKey);
  if (!current || current.resetAt <= now) {
    const resetAt = now + windowMs;
    rateLimitStore.set(clientKey, { count: 1, resetAt });
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      resetAt,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  current.count += 1;
  const allowed = current.count <= limit;
  const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));

  return {
    allowed,
    limit,
    remaining: Math.max(0, limit - current.count),
    resetAt: current.resetAt,
    retryAfterSeconds,
  };
}
