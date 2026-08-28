import { headers } from "next/headers";

const FALLBACK_ORIGIN = "https://alexandercheprasov.ru";

const trustedHosts = new Set([
  "alexandercheprasov.ru",
  "www.alexandercheprasov.ru",
  "alexander-cheprasov-portfolio.vera-nadezhda-it.chatgpt.site",
  "localhost:3000",
]);

export async function getSiteOrigin() {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = (forwardedHost ?? requestHeaders.get("host"))?.toLowerCase();

  if (!host || !trustedHosts.has(host)) {
    return FALLBACK_ORIGIN;
  }

  return host.startsWith("localhost") ? `http://${host}` : `https://${host}`;
}
