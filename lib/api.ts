export type Category = "DULCE_DE_LECHE" | "CHOCOLATES" | "CREMAS" | "AL_AGUA" | "SIN_TACC" | "DIET";

export type Flavor = { id: number; name: string; category: Category; color: string; packaged: boolean };
export type TubSize = { code: string; name: string; maxFlavors: number; price: number | null };
export type Catalog = { flavors: Flavor[]; sizes: TubSize[] };

export const categories: { key: Category; label: string }[] = [
  { key: "DULCE_DE_LECHE", label: "Dulce de leche" },
  { key: "CHOCOLATES", label: "Chocolates" },
  { key: "CREMAS", label: "Cremas" },
  { key: "AL_AGUA", label: "Al agua" },
  { key: "SIN_TACC", label: "Sin TACC" },
  { key: "DIET", label: "Diet" },
];

export const publicApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; errors: Record<string, string> };

/** Llama al backend desde el navegador y traduce cualquier falla a un mensaje mostrable. `status` 0 = sin respuesta. */
export async function request<T>(url: string, init: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(30_000) });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (res.ok) return { ok: true, data };
    return { ok: false, status: res.status, message: data?.detail ?? "No pudimos completar el envío.", errors: data?.errors ?? {} };
  } catch {
    return {
      ok: false,
      status: 0,
      message: init.method === "GET"
        ? "No pudimos conectarnos. Revisá tu conexión y probá de nuevo."
        : "No pudimos confirmar el envío. Revisá tu conexión antes de volver a intentar.",
      errors: {},
    };
  }
}

/** Envía un formulario público. */
export function post<T>(path: string, body: FormData | object): Promise<ApiResult<T>> {
  const isForm = body instanceof FormData;
  return request<T>(publicApiUrl + path, {
    method: "POST",
    headers: isForm ? undefined : { "Content-Type": "application/json" },
    body: isForm ? body : JSON.stringify(body),
  });
}

export const money = (value: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
