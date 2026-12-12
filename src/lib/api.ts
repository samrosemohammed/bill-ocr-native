import { API_URL, authClient } from "@/lib/auth-client";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  const cookie = await authClient.getCookie();
  const headers = new Headers(init.headers);
  if (cookie) headers.set("Cookie", cookie);

  try {
    return await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      credentials: "omit", // the cookie is attached manually above
    });
  } catch (e) {
    console.error("[API FETCH ERROR]", {
      path,
      method: init.method,
      bodyType: init.body?.constructor?.name,
      isFormData: init.body instanceof FormData,
      error: e,
    });

    if (init.signal?.aborted) {
      throw new ApiError("Upload cancelled or timed out.", 0);
    }

    throw new ApiError(
      e instanceof Error ? e.message : "Network request failed",
      0,
    );
  }
}

export async function apiJson<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await apiFetch(path, init);
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // Stale or expired session: sign out so the app returns to login
    if (res.status === 401) void authClient.signOut();
    throw new ApiError(data?.error ?? "Something went wrong.", res.status);
  }
  return data as T;
}
