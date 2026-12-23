"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { categories, money, type Catalog, type Category, type Flavor } from "@/lib/api";
import { featured } from "@/lib/showcase";
import { site } from "@/lib/site";
import { storeName, type Store } from "@/lib/stores";
import { Scoop } from "./Art";
import CatalogError from "./CatalogError";
import Hero from "./Hero";
import Nota from "./Nota";
import Pot from "./Pot";
import Showcase from "./Showcase";
import StoreMap from "./StoreMap";
import StoreOptions from "./StoreOptions";

const WEIGHT: Record<string, string> = { CUARTO: "un 1/4 kilo", MEDIO: "un 1/2 kilo", KILO: "1 kilo" };

/** Portada, sabores, pedido y mapa comparten lo elegido: se suma un sabor arriba o un local abajo y aparece en el pedido. */
type Props = { catalog: Catalog | null; stores: Store[] | null; start?: number; children: React.ReactNode };

export default function HomeOrder({ catalog, stores: loaded, start, children }: Props) {
  const stores = loaded ?? [];
  const [sizeCode, setSizeCode] = useState(catalog?.sizes[0]?.code);
  const [picked, setPicked] = useState<number[]>(start && catalog?.flavors.some((f) => f.id === start && !f.packaged) ? [start] : []);
  const [category, setCategory] = useState<Category>("DULCE_DE_LECHE");
  const [storeId, setStoreId] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState<{ field: "flavors" | "store"; text: string } | null>(null);
  const flavorsTitle = useRef<HTMLHeadingElement>(null);
  const storeSelect = useRef<HTMLSelectElement>(null);

  const flavors = catalog?.flavors.filter((f) => !f.packaged) ?? [];
  const size = catalog?.sizes.find((s) => s.code === sizeCode);
  const store = stores.find((s) => s.id === storeId);
  const chosen = picked.flatMap((id) => flavors.find((f) => f.id === id) ?? []);
  const max = size?.maxFlavors ?? 0;
  const full = picked.length >= max;
  const groups = categories.filter((c) => flavors.some((f) => f.category === c.key));

  function toggle(flavor: Flavor) {
    if (picked.includes(flavor.id)) {
      setPicked(picked.filter((id) => id !== flavor.id));
      setStatus("");
    } else if (full) {
      setStatus(`El pote de ${size!.name} lleva hasta ${max} sabores. Sacá uno para sumar ${flavor.name}.`);
    } else {
      setPicked([...picked, flavor.id]);
      setStatus("");
      if (error?.field === "flavors") setError(null);
    }
  }

  /** Desde la portada: suma el sabor (si ya estaba, lo deja) y baja al pedido. */
  function pickFromHero(id: number) {
    if (!picked.includes(id)) toggle(flavors.find((f) => f.id === id)!);
    document.getElementById("pedido")?.scrollIntoView();
    flavorsTitle.current?.focus({ preventScroll: true });
  }

  function changeSize(code: string) {
    const next = catalog!.sizes.find((s) => s.code === code)!;
    const removed = chosen.slice(next.maxFlavors).map((f) => f.name);
    setSizeCode(code);
    setPicked(picked.slice(0, next.maxFlavors));
    setStatus(removed.length ? `El pote de ${next.name} lleva hasta ${next.maxFlavors} sabores: sacamos ${removed.join(", ")}.` : "");
  }

  function orderFrom(id: string) {
    setStoreId(id);
    if (error?.field === "store") setError(null);
    document.getElementById("pedido")?.scrollIntoView();
    flavorsTitle.current?.focus({ preventScroll: true });
  }

  const message = [
    `QUIERO ${WEIGHT[sizeCode ?? ""] ?? size?.name ?? ""}`,
    "SABORES:",
    "",
    ...(chosen.length ? chosen.map((f) => `* ${f.name}`) : ["* …"]),
    ...(store ? ["", `LOCAL: ${storeName(store)}`] : []),
  ].join("\n");

  function send() {
    if (!chosen.length) {
      setError({ field: "flavors", text: "Elegí al menos un sabor." });
      flavorsTitle.current?.focus();
      return;
    }
    if (!store) {
      setError({ field: "store", text: "Elegí a qué local le pedís." });
      storeSelect.current?.focus();
      return;
    }
    // Sin número cargado, WhatsApp abre con el mensaje listo y pide elegir el contacto.
    const number = store.whatsapp ?? site.whatsapp ?? "";
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const count = `${picked.length} de ${max}`;

  return (
    <>
      <Hero items={featured(flavors)} picked={picked} onPick={pickFromHero} />

      <section id="sabores" className="taste">
        <div className="wrap taste-head">
          <h2>¿De qué lo querés?</h2>
          <p>Elegí un vaso del mostrador y sumalo a tu pedido.</p>
        </div>
        {catalog ? (
          <>
            <Showcase flavors={flavors} picked={picked} onToggle={toggle} />
            <div className="wrap taste-foot">
              <a className="button" href="#pedido">{picked.length ? `Seguir con mi pedido (${count})` : "Armar mi pedido"}</a>
              <Link href="/nuestros-sabores">Ver los {catalog.flavors.length} sabores</Link>
              <p className="taste-status">{status}</p>
            </div>
          </>
        ) : <div className="wrap"><CatalogError /></div>}
      </section>

      <section id="pedido" className="quick">
        <div className="wrap">
          <h2>Armá tu pedido</h2>
          {catalog && size && loaded ? (
            <>
              <div className="build">
                <fieldset>
                  <legend>Tamaño</legend>
                  <div className="size-options">
                    {catalog.sizes.map((s) => (
                      <label key={s.code} className="size">
                        <input type="radio" name="tamano" checked={s.code === sizeCode} onChange={() => changeSize(s.code)} />
                        <span className="size-name">{s.name}</span>
                        <span>Hasta {s.maxFlavors} sabores</span>
                        {s.price !== null && <strong>{money(s.price)}</strong>}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Pot flavors={chosen} slots={max} size={catalog.sizes.indexOf(size) / Math.max(1, catalog.sizes.length - 1)} onRemove={toggle} />

                <div className="build-flavors">
                  <h3 ref={flavorsTitle} tabIndex={-1}>Sabores <span>{count}</span></h3>
                  <p role="status" className="quick-status">{status}</p>
                  {error?.field === "flavors" && <p role="alert" className="error">{error.text}</p>}
                  <fieldset className="filter">
                    <legend className="sr-only">Tipo de sabor</legend>
                    {groups.map((c) => (
                      <label key={c.key}><input type="radio" name="tipo" className="sr-only" checked={category === c.key} onChange={() => setCategory(c.key)} />{c.label}</label>
                    ))}
                  </fieldset>
                  <div className="chips">
                    {flavors.filter((f) => f.category === category).map((f) => (
                      <label key={f.id} className="chip">
                        <input type="checkbox" checked={picked.includes(f.id)} disabled={full && !picked.includes(f.id)} onChange={() => toggle(f)} />
                        <Scoop color={f.color} />
                        {f.name}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="send">
                <div>
                  <label htmlFor="local" className="step-label">Local</label>
                  <select id="local" ref={storeSelect} value={storeId} aria-invalid={error?.field === "store" || undefined} aria-describedby="local-error"
                    onChange={(e) => { setStoreId(e.target.value); if (error?.field === "store") setError(null); }}>
                    <option value="">Elegí tu La Chiara más cercana</option>
                    <StoreOptions stores={stores} />
                  </select>
                  <p id="local-error" role="alert" className="error">{error?.field === "store" ? error.text : ""}</p>
                </div>

              <aside className="chat" aria-label="Tu mensaje">
                <p className="chat-title">Así le llega al local</p>
                <p className="bubble">{message}</p>
                <button type="button" className="button button-whatsapp" onClick={send}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.9a8.1 8.1 0 1 1-4.3 15l-.4-.2-2.6.7.7-2.5-.2-.4A8.1 8.1 0 0 1 12 3.900Zm-3.300 3.700c-.2 0-.5 0-.7.3-.3.3-1 .9-1 2.200s1 2.600 1.100 2.800c.1.200 1.900 3 4.700 4.100 2.300.9 2.800.7 3.300.7.500-.1 1.600-.7 1.800-1.300.2-.6.2-1.200.2-1.300-.1-.1-.3-.2-.5-.300l-1.800-.900c-.3-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-.300-.100-1.200-.400-2.200-1.400-.8-.7-1.400-1.600-1.500-1.900-.2-.300 0-.400.1-.500l.4-.500.3-.400v-.500l-.8-1.900c-.2-.500-.4-.400-.6-.400h-.5Z" /></svg>
                  Pedir por WhatsApp
                </button>
                <p className="chat-hint">El local te confirma precio y horario por el chat.</p>
                <Nota>cada dueño carga su WhatsApp desde el panel. Mientras falte, WhatsApp pide elegir a quién mandarle el mensaje.</Nota>
              </aside>
              </div>
            </>
          ) : <CatalogError what={catalog ? "los locales" : undefined} />}
        </div>
      </section>

      {children}

      {loaded && <StoreMap stores={loaded} onOrder={catalog ? orderFrom : undefined} />}
    </>
  );
}
