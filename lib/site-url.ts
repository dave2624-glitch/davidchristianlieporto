/** Absolute production URL, used for canonical links, Open Graph and the sitemap. */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  try {
    return new URL(configured).origin;
  } catch {
    return "http://localhost:3000";
  }
}
