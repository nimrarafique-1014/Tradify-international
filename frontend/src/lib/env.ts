const normalizeUrl = (url: string): string => {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (!trimmed) return "";

  // Allow plain HTTP only for local development hosts
  if (/^http:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(trimmed)) {
    return trimmed;
  }

  // Upgrade any non-local http:// URL to https:// to prevent browser Mixed Content blocks
  if (/^http:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, "https://");
  }

  // If protocol was omitted (e.g. "tradify-backend.vercel.app"), prepend https://
  if (!/^https:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return trimmed;
};

export function getApiUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (configured && configured.trim().length > 0) {
    return normalizeUrl(configured);
  }
  return process.env.NODE_ENV === "production" ? "" : "http://localhost:4001";
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured && configured.trim().length > 0) {
    return normalizeUrl(configured);
  }
  return "http://localhost:3000";
}
