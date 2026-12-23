import { request, type ApiResult } from "./api";

export const SESSION = "/api/v1/session";

export type Call = <T>(method: "GET" | "POST" | "PUT" | "DELETE", path: string, body?: object) => Promise<ApiResult<T>>;

/** Llamada con sesión, por el mismo dominio del sitio. Hay que leer SESSION antes: entrega la cookie contra falsificación. */
export const send: Call = <T>(method: string, path: string, body?: object) => {
  const token = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/)?.[1];
  return request<T>(path, {
    method,
    headers: { ...(body && { "Content-Type": "application/json" }), ...(token && { "X-XSRF-TOKEN": decodeURIComponent(token) }) },
    body: body && JSON.stringify(body),
  });
};
