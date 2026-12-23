/** Heladería La Chiara. Se administran desde el panel; `whatsapp` viene listo para wa.me (549 + área + número). */
export type Store = {
  id: string;
  city: string;
  province: string;
  address: string | null;
  lat: number;
  lng: number;
  whatsapp: string | null;
};

export const provincesOf = (stores: Store[]) =>
  [...new Set(stores.map((s) => s.province))].sort((a, b) => a.localeCompare(b, "es"));

export const storeName = (s: Pick<Store, "city" | "address">) => (s.address ? `${s.city}, ${s.address}` : s.city);
