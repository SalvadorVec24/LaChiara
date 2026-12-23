"use client";

import { useEffect, useRef, useState } from "react";
import { categories, money, post, type Catalog, type TubSize } from "@/lib/api";
import { site } from "@/lib/site";
import { Scoop } from "./Art";
import Field, { checkForm } from "./Field";
import Pot from "./Pot";

type TubDraft = { key: number; size: TubSize; flavorIds: number[] };
type Confirmation = { number: number; total: number | null; summary: string };

const MAX_TUBS = 10;
const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function OrderBuilder({ catalog }: { catalog: Catalog }) {
  const flavors = catalog.flavors.filter((f) => !f.packaged);
  const byId = new Map(flavors.map((f) => [f.id, f]));

  const [tubs, setTubs] = useState<TubDraft[]>([{ key: 1, size: catalog.sizes[0], flavorIds: [] }]);
  const [activeKey, setActiveKey] = useState(1);
  const [query, setQuery] = useState("");
  const [delivery, setDelivery] = useState<"RETIRO" | "ENVIO">("RETIRO");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Confirmation | null>(null);
  const inFlight = useRef(false); // el estado llega tarde para frenar un doble clic
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const flavorsHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (done) doneHeading.current?.focus(); }, [done]);

  const active = tubs.find((t) => t.key === activeKey) ?? tubs[0];
  const activeIndex = tubs.indexOf(active);
  const full = active.flavorIds.length >= active.size.maxFlavors;
  const names = (tub: TubDraft) => tub.flavorIds.map((id) => byId.get(id)!.name).join(", ");
  const total = tubs.every((t) => t.size.price !== null) ? tubs.reduce((sum, t) => sum + t.size.price!, 0) : null;

  const update = (change: Partial<TubDraft>) =>
    setTubs(tubs.map((t) => (t.key === active.key ? { ...t, ...change } : t)));

  function changeSize(size: TubSize) {
    const kept = active.flavorIds.slice(0, size.maxFlavors);
    const removed = active.flavorIds.slice(size.maxFlavors).map((id) => byId.get(id)!.name);
    update({ size, flavorIds: kept });
    setMessage(removed.length ? `El pote de ${size.name} lleva hasta ${size.maxFlavors} sabores: sacamos ${removed.join(", ")}.` : "");
  }

  function toggle(id: number) {
    const chosen = active.flavorIds.includes(id);
    if (!chosen && full) return;
    setError("");
    setMessage("");
    update({ flavorIds: chosen ? active.flavorIds.filter((f) => f !== id) : [...active.flavorIds, id] });
  }

  function edit(key: number) {
    setActiveKey(key);
    setMessage("");
    setError("");
    setQuery("");
    flavorsHeading.current?.focus();
  }

  function addTub() {
    const key = Math.max(...tubs.map((t) => t.key)) + 1;
    setTubs([...tubs, { key, size: active.size, flavorIds: [] }]);
    edit(key);
  }

  function removeTub(key: number) {
    const rest = tubs.filter((t) => t.key !== key);
    setTubs(rest);
    edit(key === active.key ? rest[0].key : active.key);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    const form = e.currentTarget;
    const empty = tubs.find((t) => t.flavorIds.length === 0);
    if (empty) {
      edit(empty.key);
      setError(tubs.length > 1 ? `Elegí al menos un sabor para el pote ${tubs.indexOf(empty) + 1}.` : "Elegí al menos un sabor.");
      return;
    }
    if (!checkForm(form)) return;

    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    inFlight.current = true;
    setSending(true);
    setError("");
    const result = await post<{ number: number; total: number | null }>("/api/v1/orders", {
      customerName: text("customerName"),
      phone: text("phone"),
      deliveryMode: delivery,
      address: delivery === "ENVIO" ? text("address") : null,
      notes: text("notes"),
      items: tubs.map((t) => ({ sizeCode: t.size.code, flavorIds: t.flavorIds })),
    });
    inFlight.current = false;
    setSending(false);
    if (!result.ok) {
      setFieldErrors(result.errors);
      setError(result.message);
      return;
    }
    const lines = tubs.map((t) => `${t.size.name}: ${names(t)}`);
    setDone({
      ...result.data,
      summary: [
        `Hola, soy ${text("customerName")}. Hice el pedido ${result.data.number} en la web:`,
        ...lines,
        delivery === "ENVIO" ? `Envío a ${text("address")}` : "Lo retiro en el local",
      ].join("\n"),
    });
  }

  if (done) {
    return (
      <section className="done">
        <h2 ref={doneHeading} tabIndex={-1}>Recibimos tu pedido {done.number}</h2>
        <p>Te vamos a contactar para confirmar {done.total === null ? "el precio y el horario" : "el horario"}.</p>
        <ul>{tubs.map((t) => <li key={t.key}><strong>{t.size.name}</strong> {names(t)}</li>)}</ul>
        {done.total !== null && <p>Total: <strong>{money(done.total)}</strong>{delivery === "ENVIO" && ", sin el envío"}</p>}
        {site.whatsapp && (
          <a className="button" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(done.summary)}`} target="_blank" rel="noopener noreferrer">
            Avisar por WhatsApp
          </a>
        )}
      </section>
    );
  }

  const pot = {
    flavors: active.flavorIds.map((id) => byId.get(id)!),
    slots: active.size.maxFlavors,
    size: catalog.sizes.indexOf(active.size) / Math.max(1, catalog.sizes.length - 1),
  };
  const visible = flavors.filter((f) => normalize(f.name).includes(normalize(query.trim())));

  return (
    <form className="order" onSubmit={submit} noValidate>
      <div className="order-main">
        <fieldset className="sizes">
          <legend>Elegí el tamaño{tubs.length > 1 && ` del pote ${activeIndex + 1}`}</legend>
          <div className="size-options">
            {catalog.sizes.map((size) => (
              <label key={size.code} className="size">
                <input type="radio" name="size" checked={active.size.code === size.code} onChange={() => changeSize(size)} />
                <span className="size-name">{size.name}</span>
                <span>Hasta {size.maxFlavors} sabores</span>
                {size.price !== null && <strong>{money(size.price)}</strong>}
              </label>
            ))}
          </div>
        </fieldset>

        <section className="picker" aria-labelledby="picker-title">
          <h2 id="picker-title" ref={flavorsHeading} tabIndex={-1}>Elegí los sabores{tubs.length > 1 && ` del pote ${activeIndex + 1}`}</h2>
          <p aria-live="polite" className="picker-status">
            {message || (full
              ? `Completaste los ${active.size.maxFlavors} sabores. Para cambiar uno, primero sacalo.`
              : `Llevás ${active.flavorIds.length} de ${active.size.maxFlavors}.`)}
          </p>
          <Pot {...pot} className="pot-inline" onRemove={(f) => toggle(f.id)} />
          <label htmlFor="flavor-search">Buscar un sabor</label>
          <input id="flavor-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault(); }} />
          {visible.length === 0 && <p>No hay sabores con “{query.trim()}”. Probá con otra palabra.</p>}
          {categories.map((category) => {
            const list = visible.filter((f) => f.category === category.key);
            return list.length > 0 && (
              <fieldset key={category.key} className="flavor-group">
                <legend>{category.label}</legend>
                <div className="chips">
                  {list.map((flavor) => {
                    const checked = active.flavorIds.includes(flavor.id);
                    return (
                      <label key={flavor.id} className="chip">
                        <input type="checkbox" checked={checked} disabled={full && !checked} onChange={() => toggle(flavor.id)} />
                        <Scoop color={flavor.color} />
                        {flavor.name}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </section>

        <section className="details">
          <h2>Tus datos</h2>
          <Field label="Nombre" name="customerName" autoComplete="name" maxLength={120} error={fieldErrors.customerName} data-missing="Ingresá tu nombre" />
          <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" pattern="[0-9+\(\)\-\s]{8,30}" maxLength={30} hint="Con código de área" error={fieldErrors.phone}
            data-missing="Ingresá un teléfono" data-invalid="Ingresá un teléfono válido, con código de área" />
          <fieldset className="delivery">
            <legend>¿Cómo lo recibís?</legend>
            <label><input type="radio" name="delivery" checked={delivery === "RETIRO"} onChange={() => setDelivery("RETIRO")} /> Lo retiro en el local</label>
            <label><input type="radio" name="delivery" checked={delivery === "ENVIO"} onChange={() => setDelivery("ENVIO")} /> Me lo envían</label>
          </fieldset>
          {delivery === "ENVIO" && (
            <Field label="Dirección" name="address" autoComplete="street-address" maxLength={200} hint="Calle, número, piso y localidad" error={fieldErrors.address} data-missing="Ingresá la dirección para el envío" />
          )}
          <Field as="textarea" label="Aclaraciones" name="notes" optional rows={3} maxLength={500} error={fieldErrors.notes} />
        </section>
      </div>

      <aside className="summary" aria-label="Tu pedido">
        <Pot {...pot} className="pot-aside" />
        <ul>
          {tubs.map((tub, i) => (
            <li key={tub.key} data-active={tubs.length > 1 && tub.key === active.key ? "" : undefined}>
              <p><strong>{tub.size.name}</strong> {names(tub) || "Sin sabores todavía"}</p>
              {tubs.length > 1 && (
                <p className="tub-actions">
                  {tub.key !== active.key && <button type="button" onClick={() => edit(tub.key)}>Editar<span className="sr-only"> pote {i + 1}</span></button>}
                  <button type="button" onClick={() => removeTub(tub.key)}>Quitar<span className="sr-only"> pote {i + 1}</span></button>
                </p>
              )}
            </li>
          ))}
        </ul>
        {tubs.length < MAX_TUBS && active.flavorIds.length > 0 && <button type="button" className="button-line" onClick={addTub}>Agregar otro pote</button>}
        <p className="total">{total === null ? "Te confirmamos el precio cuando te contactamos." : <>Total <strong>{money(total)}</strong></>}</p>
        <p role="alert" className="error">{error}</p>
        <button type="submit" className="button" disabled={sending}>{sending ? "Enviando…" : "Realizar pedido"}</button>
      </aside>
    </form>
  );
}
