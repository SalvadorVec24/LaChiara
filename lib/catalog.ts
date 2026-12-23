import { connection } from "next/server";
import { publicApiUrl, type Catalog } from "./api";
import type { Prize } from "./points";
import type { Store } from "./stores";

/** Lee del backend. Devuelve null si no responde, para que la página lo pueda explicar. */
async function read<T>(path: string): Promise<T | null> {
  await connection(); // el build no depende de que el backend esté levantado
  try {
    const res = await fetch(`${process.env.API_URL || publicApiUrl}${path}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(`No se pudo leer ${path}`, error);
    return null;
  }
}

export const getCatalog = () => read<Catalog>("/api/v1/catalog");
export const getPrizes = () => read<Prize[]>("/api/v1/prizes");
export const getStores = () => read<Store[]>("/api/v1/stores");
