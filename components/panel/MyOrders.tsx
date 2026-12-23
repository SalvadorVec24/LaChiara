"use client";

import Link from "next/link";
import { statuses, type StockOrder } from "@/lib/panel";
import OrderCard from "./OrderCard";
import { Loading, useLoad, usePanel } from "./Shell";

export default function MyOrders() {
  const { store } = usePanel();
  const { data, error, reload } = useLoad<StockOrder[]>(`/api/v1/panel/stores/${store.id}/stock-orders`);
  if (!data) return <Loading error={error} retry={reload} />;
  return (
    <div>
      <div className="panel-title"><h1>Mis pedidos</h1></div>
      {data.length === 0 && <p className="panel-empty">Todavía no hiciste pedidos. <Link href="/panel">Armá el primero</Link>.</p>}
      <ul className="order-list">
        {data.map((o) => (
          <OrderCard key={o.number} order={o} title={`Pedido ${o.number}`}>
            <span className="status" data-status={o.status}>{statuses.find((s) => s.key === o.status)!.label}</span>
          </OrderCard>
        ))}
      </ul>
    </div>
  );
}
