

const BASE_URL: string = import.meta.env.VITE_API_URL ?? "";

/** خطأ من السيرفر بشكل { error, code } */
export class ApiError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

type Query = Record<string, string | number | null | undefined>;

/** الطلب المشترك: بيرمي ApiError لو الجواب مش ناجح */
async function request<T>(path: string, init: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, init);

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as {
      error?: string;
      code?: string;
    } | null;
    throw new ApiError(
      body?.error ?? "صار خطأ، جرّب مرة ثانية",
      body?.code ?? "UNKNOWN",
      res.status,
    );
  }

  return (await res.json()) as T;
}

export function apiGet<T>(
  path: string,
  query: Query = {},
  signal?: AbortSignal,
): Promise<T> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();

  return request<T>(`${path}${qs ? `?${qs}` : ""}`, { signal });
}

export function apiPost<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
}