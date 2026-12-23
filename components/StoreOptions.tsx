import { provincesOf, storeName, type Store } from "@/lib/stores";

/** Opciones de un select, agrupadas por provincia. */
export default function StoreOptions({ stores }: { stores: Store[] }) {
  return provincesOf(stores).map((p) => (
    <optgroup key={p} label={p}>
      {stores.filter((s) => s.province === p).map((s) => <option key={s.id} value={s.id}>{storeName(s)}</option>)}
    </optgroup>
  ));
}
