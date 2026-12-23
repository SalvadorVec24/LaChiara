"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Flavor } from "@/lib/api";
import { featured } from "@/lib/showcase";

type Props = { flavors: Flavor[]; picked: number[]; onToggle: (flavor: Flavor) => void };

/** Un sabor por vez, a pantalla llena. Los vasos del mostrador cambian de sabor. */
export default function Showcase({ flavors, picked, onToggle }: Props) {
  const items = featured(flavors);
  const [{ now, before, back }, setView] = useState({ now: 0, before: -1, back: false });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const shelf = useRef<HTMLDivElement>(null);

  function show(next: number) {
    if (next === now || !items[next]) return;
    setView({ now: next, before: now, back: next < now });
    // Sólo mueve el mostrador, nunca la página.
    const cup = shelf.current?.children[next] as HTMLElement | undefined;
    if (cup) shelf.current!.scrollTo({ left: cup.offsetLeft - (shelf.current!.clientWidth - cup.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function swipe(e: React.TouchEvent) {
    if (!touch.current) return;
    const x = e.changedTouches[0].clientX - touch.current.x;
    const y = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) show(now + (x < 0 ? 1 : -1));
    touch.current = null;
  }

  if (!items.length) return null;

  return (
    <div className="show" data-back={back || undefined}>
      <div className="show-stage" onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={swipe}>
        {items.map((item, i) => {
          const added = picked.includes(item.id);
          return (
            <div key={item.id} className="show-flavor" data-state={i === now ? "now" : i === before ? "before" : undefined} data-dark={item.dark} inert={i !== now} style={{ "--flood": item.flood } as React.CSSProperties}>
              <div className="wrap show-grid">
                <div className="show-text">
                  <h3>{item.name}</h3>
                  <button type="button" className="button" aria-pressed={added} aria-label={added ? `Sacar ${item.name} del pedido` : `Sumar ${item.name} al pedido`} onClick={() => onToggle(flavors.find((f) => f.id === item.id)!)}>
                    {added ? "✓ En tu pedido" : "Sumar a mi pedido"}
                  </button>
                </div>
                <Image className="show-cup" src={item.photo} alt="" sizes="(min-width: 60rem) 32rem, 80vw" />
              </div>
            </div>
          );
        })}
      </div>

      <fieldset className="shelf-wrap">
        <legend className="sr-only">Elegí qué sabor ver</legend>
        <div className="shelf" ref={shelf}>
          {items.map((item, i) => (
            <label key={item.id} className="shelf-cup">
              <input type="radio" name="vidriera" className="sr-only" checked={i === now} onChange={() => show(i)} />
              <Image src={item.photo} alt="" sizes="8rem" />
              <span>{item.name}{picked.includes(item.id) && <b aria-label=", en tu pedido"> ✓</b>}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
