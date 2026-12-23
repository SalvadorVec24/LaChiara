"use client";

import { useState } from "react";
import { amount, statuses, type Status, type StockLine, type StockOrder } from "@/lib/panel";
import OrderCard from "./OrderCard";
import StockLines from "./StockLines";
import { Loading, useLoad, usePanel } from "./Shell";

const PENDING: Status[] = ["RECIBIDO", "EN_PREPARACION"];

export default function AdminOrders() {
  const { call } = usePanel();
  const { data, error, reload } = useLoad<StockOrder[]>("/api/v1/admin/stock-orders");
  const [filter, setFilter] = useState<"PENDIENTES" | "TODOS">("PENDIENTES");
  const [problem, setProblem] = useState("");
  if (!data) return <Loading error={error} retry={reload} />;

  const pending = data.filter((o) => PENDING.includes(o.status));
  const shown = filter === "TODOS" ? data : pending;
  const totals = new Map<string, StockLine>();
  for (const o of pending) for (const i of o.items) totals.set(i.flavor, { ...i, quantity: (totals.get(i.flavor)?.quantity ?? 0) + i.quantity });
  const lines = [...totals.values()].sort((a, b) => b.quantity - a.quantity || a.flavor.localeCompare(b.flavor, "es"));

  async function changeStatus(number: number, status: string) {
    const result = await call("PUT", `/api/v1/admin/stock-orders/${number}/status`, { status });
    setProblem(result.ok ? "" : result.message);
    reload();
  }

  return (
    <div>
      <div className="panel-title"><h1>Pedidos de stock</h1></div>
      <div className="stock">
        <div>
          <fieldset className="filter">
            <legend className="sr-only">Qué pedidos ver</legend>
            <label><input type="radio" name="ver" className="sr-only" checked={filter === "PENDIENTES"} onChange={() => setFilter("PENDIENTES")} />Pendientes ({pending.length})</label>
            <label><input type="radio" name="ver" className="sr-only" checked={filter === "TODOS"} onChange={() => setFilter("TODOS")} />Todos</label>
          </fieldset>
          <p role="alert" className="error">{problem}</p>
          {shown.length === 0 && <p className="panel-empty">{filter === "TODOS" ? "Todavía no llegó ningún pedido." : "No hay pedidos pendientes."}</p>}
          <ul className="order-list">
            {shown.map((o) => (
              <OrderCard key={o.number} order={o} title={`${o.number}. ${o.store}`}>
                <select aria-label={`Estado del pedido ${o.number}`} value={o.status} data-status={o.status} className="status" onChange={(e) => changeStatus(o.number, e.target.value)}>
                  {statuses.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </OrderCard>
            ))}
          </ul>
        </div>
        <aside className="stock-summary" aria-labelledby="preparar">
          <h2 id="preparar">Para preparar</h2>
          <p>{lines.length ? `Suma de los pedidos pendientes: ${amount(lines)}.` : "Nada por ahora."}</p>
          <StockLines lines={lines} />
        </aside>
      </div>
    </div>
  );
}
