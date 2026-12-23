import { amount, when, type StockOrder } from "@/lib/panel";
import StockLines from "./StockLines";

export default function OrderCard({ order, title, children }: { order: StockOrder; title: string; children: React.ReactNode }) {
  return (
    <li className="order-card">
      <div className="order-head">
        <div>
          <h2>{title}</h2>
          <p className="hint">{when(order.createdAt)}, {amount(order.items)}</p>
        </div>
        {children}
      </div>
      <StockLines lines={order.items} />
      {order.notes && <p className="order-notes">{order.notes}</p>}
    </li>
  );
}
