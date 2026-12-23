"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/api";
import { amount, flavorsCount, franchises, type Product, type Stock, type StockOrder } from "@/lib/panel";
import { storeName } from "@/lib/stores";
import { Scoop } from "../Art";
import { Loading, useLoad, usePanel } from "./Shell";
import StockLines from "./StockLines";
import { useSubmit } from "./useSubmit";

const MAX = 99;
type Draft = Record<number, number>;

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function readDraft(key: string): Draft {
  try { return JSON.parse(localStorage.getItem(key) ?? "{}"); } catch { return {}; }
}

export default function StockForm() {
  const { store } = usePanel();
  const { data, error, reload } = useLoad<Stock>(`/api/v1/panel/stores/${store.id}/stock`);
  if (!data) return <Loading error={error} retry={reload} />;
  return <Form key={store.id} stock={data} />;
}

function Form({ stock }: { stock: Stock }) {
  const { store, call } = usePanel();
  const draftKey = `pedido-stock:${store.id}`;
  // Se guarda en este navegador: el pedido a medio armar no se pierde al cambiar de pantalla.
  const [draft, setDraft] = useState<Draft>(() => readDraft(draftKey));
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [onlyDemand, setOnlyDemand] = useState(false);
  const [placed, setPlaced] = useState<StockOrder | null>(null);
  const { submit, sending, error } = useSubmit();
  const [empty, setEmpty] = useState(false);
  const doneTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => { try { localStorage.setItem(draftKey, JSON.stringify(draft)); } catch { /* sin espacio o bloqueado */ } }, [draftKey, draft]);
  useEffect(() => { if (placed) doneTitle.current?.focus(); }, [placed]);

  const chosen = stock.products.filter((p) => draft[p.flavorId] > 0);
  const lines = chosen.map((p) => ({ flavor: p.name, quantity: draft[p.flavorId], packaged: p.packaged }));
  const total = amount(lines);
  const inDemand = stock.products.filter((p) => p.inDemand);
  const shown = stock.products.filter((p) => (!onlyDemand || p.inDemand) && plain(p.name).includes(plain(search.trim())));

  function change(p: Product, quantity: number) {
    setDraft({ ...draft, [p.flavorId]: Math.min(MAX, Math.max(0, quantity || 0)) });
    setEmpty(false);
  }

  function send() {
    if (!chosen.length) return setEmpty(true);
    submit(
      () => call<StockOrder>("POST", `/api/v1/panel/stores/${store.id}/stock-orders`, {
        items: chosen.map((p) => ({ flavorId: p.flavorId, quantity: draft[p.flavorId] })),
        notes,
      }),
      (order) => { setDraft({}); setNotes(""); setPlaced(order); },
    );
  }

  if (placed) {
    return (
      <section className="done">
        <h1 ref={doneTitle} tabIndex={-1}>Pedido {placed.number} enviado</h1>
        <p>La administración ya lo ve. Seguí cómo viene en <Link href="/panel/pedidos">Mis pedidos</Link>.</p>
        <StockLines lines={placed.items} />
        <button type="button" className="button" onClick={() => setPlaced(null)}>Hacer otro pedido</button>
      </section>
    );
  }

  return (
    <div>
      <div className="panel-title">
        <h1>Pedir stock</h1>
        <p>Para {storeName(store)}. “Con demanda” marca lo que más piden las otras franquicias en los últimos {stock.days} días.</p>
      </div>
      <div className="stock">
        <div>
          <div className="stock-tools">
            <div>
              <label htmlFor="buscar">Buscar un sabor</label>
              <input id="buscar" type="search" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <label className="check">
              <input type="checkbox" checked={onlyDemand} disabled={!inDemand.length} onChange={(e) => setOnlyDemand(e.target.checked)} />
              {inDemand.length ? `Sólo con demanda (${inDemand.length})` : "Todavía no hay sabores con demanda"}
            </label>
          </div>
          <p role="status" className={shown.length ? "sr-only" : "panel-empty"}>{shown.length ? flavorsCount(shown.length) : "No hay sabores con esa búsqueda."}</p>
          {categories.map((c) => {
            const items = shown.filter((p) => p.category === c.key);
            return items.length > 0 && (
              <section key={c.key} className="stock-group">
                <h2>{c.label}</h2>
                <ul>{items.map((p) => <Row key={p.flavorId} product={p} quantity={draft[p.flavorId] ?? 0} onChange={(n) => change(p, n)} />)}</ul>
              </section>
            );
          })}
          {total && <a className="stock-bar" href="#resumen"><span>{total}</span><strong>Ver pedido</strong></a>}
        </div>

        <aside id="resumen" className="stock-summary" aria-labelledby="resumen-titulo">
          <h2 id="resumen-titulo">Tu pedido</h2>
          {chosen.length
            ? <StockLines lines={lines} />
            : <p>Sumá con el botón +. Los sabores van por balde; los envasados, por caja.</p>}
          <label htmlFor="aclaraciones">Aclaraciones <span className="optional">(opcional)</span></label>
          <textarea id="aclaraciones" rows={3} maxLength={500} value={notes} onChange={(e) => setNotes(e.target.value)} />
          <p role="alert" className="error">{empty ? "Sumá al menos un sabor." : error}</p>
          <button type="button" className="button" disabled={sending} onClick={send}>{sending ? "Enviando…" : "Enviar pedido"}</button>
        </aside>
      </div>
    </div>
  );
}

function Row({ product: p, quantity, onChange }: { product: Product; quantity: number; onChange: (n: number) => void }) {
  const one = p.packaged ? "una caja" : "un balde";
  return (
    <li className="stock-row" data-active={quantity > 0 || undefined}>
      <Scoop color={p.color} />
      <div>
        <p className="stock-name"><span>{p.name}</span>{p.inDemand && <span className="demand">Con demanda</span>}</p>
        {p.packaged && <p className="hint">Envasado, por caja</p>}
        {p.demandStores > 0 && <p className="hint">{p.demandStores === 1 ? "La pidió otra franquicia" : `La pidieron otras ${franchises(p.demandStores)}`}</p>}
      </div>
      <div className="stepper">
        <button type="button" aria-label={`Sacar ${one} de ${p.name}`} disabled={!quantity} onClick={() => onChange(quantity - 1)}>−</button>
        <input type="text" inputMode="numeric" autoComplete="off" aria-label={`${p.packaged ? "Cajas" : "Baldes"} de ${p.name}`} value={quantity} onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(parseInt(e.target.value.replace(/\D/g, ""), 10))} />
        <button type="button" aria-label={`Sumar ${one} de ${p.name}`} disabled={quantity >= MAX} onClick={() => onChange(quantity + 1)}>+</button>
      </div>
    </li>
  );
}
