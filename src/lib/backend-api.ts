import { getApiBaseUrl } from "@/src/lib/backend-url";

export interface ApiPagination {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: ApiPagination;
}

interface ApiErrorResponse {
  error?: { message?: string };
}

export class BackendRequestError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "BackendRequestError";
  }
}

export async function backendRequest<T>(path: string, init: RequestInit = {}): Promise<ApiResponse<T>> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");

  const response = await fetch(`${getApiBaseUrl()}/api/v1${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  const payload = (await response.json().catch(() => null)) as
    | (ApiResponse<T> & ApiErrorResponse)
    | null;

  if (!response.ok) {
    throw new BackendRequestError(
      payload?.error?.message ?? `Backend request failed (HTTP ${response.status}).`,
      response.status,
    );
  }
  if (!payload?.success) throw new Error("Backend returned an invalid response.");
  return payload;
}
