import { unit, type StockLine } from "@/lib/panel";

export default function StockLines({ lines }: { lines: StockLine[] }) {
  return (
    <ul className="stock-lines">
      {lines.map((l) => <li key={l.flavor}><strong>{l.quantity}</strong> {unit(l.packaged, l.quantity)} de {l.flavor}</li>)}
    </ul>
  );
}
