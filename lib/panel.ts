import type { Category } from "./api";
import type { Store } from "./stores";

export type StaffRole = "ADMIN" | "FRANQUICIA";
export type Role = StaffRole | "CLIENTE";
export type PanelStore = Store & { jobsEmail: string | null; active: boolean };
export type Session = { email: string; role: Role; mustChangePassword: boolean; stores: PanelStore[] };

export type Product = { flavorId: number; name: string; category: Category; color: string; packaged: boolean; demandStores: number; inDemand: boolean };
export type Stock = { days: number; products: Product[] };

export type Status = "RECIBIDO" | "EN_PREPARACION" | "ENVIADO" | "CANCELADO";
export type StockLine = { flavor: string; quantity: number; packaged: boolean };
export type StockOrder = {
  number: number;
  storeId: string;
  store: string;
  status: Status;
  notes: string | null;
  createdBy: string;
  createdAt: string;
  items: StockLine[];
};
export type Access = { id: number; email: string; active: boolean; pending: boolean; storeIds: string[] };

export const statuses: { key: Status; label: string }[] = [
  { key: "RECIBIDO", label: "Recibido" },
  { key: "EN_PREPARACION", label: "En preparación" },
  { key: "ENVIADO", label: "Enviado" },
  { key: "CANCELADO", label: "Cancelado" },
];

export const home: Record<Role, string> = { ADMIN: "/administracion", FRANQUICIA: "/panel", CLIENTE: "/mis-puntos" };

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Los envasados (sin TACC, diet) se piden por caja; el resto, por balde. */
export const unit = (packaged: boolean, n = 1) => (packaged ? "caja" : "balde") + (n === 1 ? "" : "s");

/** "4 baldes y 2 cajas" */
export function amount(lines: Pick<StockLine, "quantity" | "packaged">[]) {
  return [false, true].flatMap((packaged) => {
    const n = lines.reduce((sum, l) => (l.packaged === packaged ? sum + l.quantity : sum), 0);
    return n ? `${n} ${unit(packaged, n)}` : [];
  }).join(" y ");
}

export const flavorsCount = (n: number) => plural(n, "sabor", "sabores");
export const franchises = (n: number) => plural(n, "franquicia", "franquicias");

const date = new Intl.DateTimeFormat("es-AR", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Argentina/Buenos_Aires" });
export const when = (iso: string) => date.format(new Date(iso));

/** 5492914567890 → 2914567890, como lo escribe una persona. */
export const localNumber = (whatsapp: string | null) => whatsapp?.replace(/^549/, "") ?? "";
