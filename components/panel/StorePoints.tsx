"use client";

import { useRef, useState } from "react";
import { money } from "@/lib/api";
import { parsePesos, points, spokenCode, type Counter, type Movement, type Prize } from "@/lib/points";
import Field, { checkForm } from "../Field";
import Movements from "./Movements";
import { Loading, useLoad, usePanel } from "./Shell";
import { useSubmit } from "./useSubmit";

export default function StorePoints() {
  const { store } = usePanel();
  return <Desk key={store.id} />;
}

function Desk() {
  const { store, call } = usePanel();
  const base = `/api/v1/panel/stores/${store.id}`;
  const movements = useLoad<Movement[]>(`${base}/points`);
  const prizes = useLoad<Prize[]>("/api/v1/panel/prizes");
  const { submit, sending, error, errors } = useSubmit();
  const [customer, setCustomer] = useState<Counter | null>(null);
  const [pesos, setPesos] = useState("");
  const [done, setDone] = useState("");
  const amount = useRef<HTMLInputElement>(null);

  const path = customer && `${base}/members/${customer.code}`;
  const spent = parsePesos(pesos);

  function find(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const code = String(new FormData(e.currentTarget).get("code"));
    setDone("");
    submit(() => call<Counter>("GET", `${base}/members/${encodeURIComponent(code.trim())}`), (c) => {
      setCustomer(c);
      setPesos("");
      requestAnimationFrame(() => amount.current?.focus());
    });
  }

  function finish(c: Counter, text: string) {
    setCustomer(c);
    setPesos("");
    setDone(`${text} ${c.name} tiene ${points(c.points)}.`);
    movements.reload();
  }

  function buy(e: React.FormEvent) {
    e.preventDefault();
    if (!spent) return amount.current?.focus();
    setDone("");
    submit(() => call<Counter>("POST", `${path}/purchases`, { pesos: spent }), (c) => finish(c, `Cargamos ${money(spent)}.`));
  }

  function redeem(p: Prize) {
    if (!confirm(`¿Canjear ${p.name} por ${points(p.points)} de ${customer!.name}?`)) return;
    setDone("");
    submit(() => call<Counter>("POST", `${path}/redemptions`, { prizeId: p.id }), (c) => finish(c, `Canjeado: ${p.name}.`));
  }

  function undo(m: Movement) {
    if (!confirm(`¿Anular ${m.prize ? `el canje de ${m.prize}` : `la compra de ${money(m.pesos!)}`} de ${m.member}?`)) return;
    setDone("");
    submit(() => call("POST", `${base}/points/${m.id}/void`), () => { setCustomer(null); setDone("Movimiento anulado."); movements.reload(); });
  }

  if (!movements.data || !prizes.data) return <Loading error={movements.error ?? prizes.error} retry={() => { movements.reload(); prizes.reload(); }} />;

  return (
    <div>
      <div className="panel-title">
        <h1>Puntos</h1>
        <p>Pedile el código al cliente y cargá lo que gastó. Suma un punto cada {money(1000)}.</p>
      </div>
      <div className="stock">
        <div>
          {!customer ? (
            <form className="panel-form" onSubmit={find} noValidate>
              <Field label="Código del cliente" name="code" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={12} pattern="\s*[A-Za-z0-9]{3}[\s\-]?[A-Za-z0-9]{3}\s*"
                hint="Está en Mis puntos, por ejemplo ABC-234" data-missing="Ingresá el código" data-invalid="Son 6 letras y números, como ABC-234" />
              <button type="submit" className="button" disabled={sending}>{sending ? "Buscando…" : "Buscar"}</button>
            </form>
          ) : (
            <section className="counter">
              <div className="order-head">
                <div><h2>{customer.name}</h2><p>{spokenCode(customer.code)}, {points(customer.points)}</p></div>
                <button type="button" className="link" onClick={() => { setCustomer(null); setDone(""); }}>Otro cliente</button>
              </div>
              <form onSubmit={buy} className="counter-buy">
                <div>
                  <label htmlFor="monto">Cuánto gastó</label>
                  <input id="monto" ref={amount} type="text" inputMode="numeric" autoComplete="off" placeholder="$" value={pesos} aria-describedby="monto-leido" onChange={(e) => setPesos(e.target.value)} />
                </div>
                <button type="submit" className="button" disabled={sending}>Cargar compra</button>
              </form>
              <p id="monto-leido" className="hint">{spent ? `Vas a cargar ${money(spent)}` : "En pesos, sin centavos"}</p>
              <h3>Canjear</h3>
              {prizes.data.length === 0 && <p>La administración todavía no cargó premios.</p>}
              <ul className="prizes">
                {prizes.data.map((p) => (
                  <li key={p.id} data-ready={customer.points >= p.points || undefined}>
                    <strong>{p.name}</strong><span>{points(p.points)}</span>
                    <button type="button" className="button-line" aria-label={`Canjear ${p.name}`} disabled={sending || customer.points < p.points} onClick={() => redeem(p)}>{customer.points < p.points ? "No le alcanza" : "Canjear"}</button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p role="alert" className="error">{errors.pesos ?? error}</p>
          <p role="status" className="saved">{done}</p>
        </div>
        <section aria-labelledby="ultimos">
          <h2 id="ultimos">Últimos movimientos</h2>
          <Movements movements={movements.data} onVoid={undo} />
        </section>
      </div>
    </div>
  );
}
