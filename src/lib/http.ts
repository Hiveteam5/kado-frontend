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

  // 204 = تمّ والبودي فاضي (مثلاً حذف من المفضلة)
  if (res.status === 204) return undefined as T;

  return (await res.json()) as T;
}

/** الهيدر بنضيفه بس للطلبات اللي بتحتاج دخول (مش لكل الطلبات) */
const authHeader = (token?: string): HeadersInit =>
  token ? { Authorization: `Bearer ${token}` } : {};

export function apiGet<T>(
  path: string,
  query: Query = {},
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();

  return request<T>(`${path}${qs ? `?${qs}` : ""}`, {
    signal,
    headers: authHeader(token),
  });
}

export function apiPost<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader(token) },
    body: JSON.stringify(body),
    signal,
  });
}

export function apiPatch<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...authHeader(token) },
    body: JSON.stringify(body),
    signal,
  });
}

/** رفع ملفات (multipart/form-data): ما منحط Content-Type، المتصفح بيحطه */
export function apiPostForm<T>(
  path: string,
  form: FormData,
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: authHeader(token),
    body: form,
    signal,
  });
}

/** تعديل مع ملف (multipart/form-data): نفس apiPostForm بس PATCH */
export function apiPatchForm<T>(
  path: string,
  form: FormData,
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "PATCH",
    headers: authHeader(token),
    body: form,
    signal,
  });
}

export function apiDelete<T = void>(
  path: string,
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "DELETE",
    headers: authHeader(token),
    signal,
  });
}