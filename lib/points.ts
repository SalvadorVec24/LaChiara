export type Prize = { id: number; name: string; points: number; active: boolean };
/** Compra si tiene `pesos`; canje si tiene `points` y `prize`. */
export type MemberMovement = { id: number; store: string; pesos: number | null; points: number | null; prize: string | null; createdAt: string; voided: boolean };
export type Movement = MemberMovement & { member: string; code: string; createdBy: string };
export type Member = { name: string; code: string; points: number; pesosToNext: number; movements: MemberMovement[] };
export type Counter = { name: string; code: string; points: number };

export const points = (n: number) => `${n.toLocaleString("es-AR")} ${n === 1 ? "punto" : "puntos"}`;

/** ABC234 → ABC-234, más fácil de dictar. */
export const spokenCode = (code: string) => `${code.slice(0, 3)}-${code.slice(3)}`;

/** Entiende "9500", "9.500", "$ 9.500,50" y descarta los centavos. */
export const parsePesos = (text: string) => Number(text.trim().replace(/[.,]\d{1,2}$/, "").replace(/\D/g, "")) || 0;
