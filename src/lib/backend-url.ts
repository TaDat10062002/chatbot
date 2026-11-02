export function getApiBaseUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.trim();
  if (!baseUrl) throw new Error("Backend URL is not configured.");
  return baseUrl.replace(/\/$/, "");
}
