const trimSlash = (url: string) => url.trim().replace(/\/+$/, "");

export function getApiUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (configured && configured.trim().length > 0) {
    return trimSlash(configured);
  }
  return process.env.NODE_ENV === "production" ? "" : "http://localhost:4001";
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured && configured.trim().length > 0) {
    return trimSlash(configured);
  }
  return "http://localhost:3000";
}
