"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Shown } from "@/lib/showcase";

type Item = Shown & { id: number };
type Props = { items: Item[]; picked: number[]; onPick: (id: number) => void };

/* Medidas de la fila, en unidades: la hoja de estilos dice cuánto mide el alto y de ahí sale la escala. */
const ROW = 380;
const PITCH = 196;
const BOX = { w: 260, h: 420 };
const DRIFT = 34;

/** Dónde va una tarjeta y qué forma tiene, según su distancia al centro: es la cara interna de un cilindro. */
function bend(t: number, half: number) {
  const d = Math.min(Math.abs(t) / half, 1.3);
  const x = t * (1 + 0.083 * d * d);
  const w = 170 + 48 * d * d;
  const edge = (at: number) => 280 + 92 * Math.min(Math.abs(at) / half, 1.15) ** 2.6;
  return { x, w, left: edge(x - w / 2), right: edge(x + w / 2) };
}

/** Rectángulo de lados desparejos con las esquinas redondeadas, centrado en la caja de la tarjeta. */
function shape(w: number, left: number, right: number, u: number) {
  const [x0, x1, y] = [(BOX.w - w) / 2, (BOX.w + w) / 2, BOX.h / 2];
  const corners = [[x0, y - left / 2], [x1, y - right / 2], [x1, y + right / 2], [x0, y + left / 2]];
  const toward = (a: number[], b: number[]) => {
    const k = 18 / Math.hypot(b[0] - a[0], b[1] - a[1]);
    return `${((a[0] + (b[0] - a[0]) * k) * u).toFixed(1)} ${((a[1] + (b[1] - a[1]) * k) * u).toFixed(1)}`;
  };
  return corners.map((c, i) => {
    const before = corners[(i + 3) % 4];
    const after = corners[(i + 1) % 4];
    return `${i ? "L" : "M"}${toward(c, before)}Q${(c[0] * u).toFixed(1)} ${(c[1] * u).toFixed(1)} ${toward(c, after)}`;
  }).join("") + "Z";
}

/** Los sabores pasan en arco. Se arrastran, se pausan y, al tocar uno, queda en el pedido. */
export default function Hero({ items, picked, onPick }: Props) {
  const row = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const [paused, setPaused] = useState(false);

  // La fila se repite para que alcance en cualquier ancho; sólo la primera vuelta es accesible con teclado.
  const cards = items.length ? Array.from({ length: Math.ceil(16 / items.length) }, () => items).flat() : [];
  const total = cards.length * PITCH;

  useEffect(() => {
    const el = row.current;
    if (!el || !total) return;
    const nodes = [...el.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let u = 1, half = 720, speed = 0, last = 0, frame = 0;
    let goal: number | null = null;
    let over = false, visible = true, dragged = false;
    let drag: { id: number; x: number; from: number; at: number; lastX: number } | null = null;

    const wrap = (t: number) => ((t + total / 2) % total + total) % total - total / 2;

    function draw() {
      nodes.forEach((node, i) => {
        const t = wrap(i * PITCH - position.current);
        const { x, w, left, right } = bend(t, half);
        node.style.transform = `translate(${((x - BOX.w / 2) * u).toFixed(2)}px, -50%)`;
        if (Math.abs(x) - w > half * 1.05) return;
        node.style.clipPath = `path("${shape(w, left, right, u)}")`;
        node.style.setProperty("--grow", Math.min(w / 170, Math.min(left, right) / 280).toFixed(3));
      });
    }

    function measure() {
      u = el!.clientHeight / ROW;
      half = (el!.clientWidth / u) * 0.49;
      draw();
      el!.dataset.ready = "";
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      frame = 0;
      const cruise = paused || over || still.matches || el!.querySelector(":focus-visible") ? 0 : DRIFT;
      if (goal !== null) {
        position.current += (goal - position.current) * (1 - Math.exp(-dt * 8));
        if (Math.abs(goal - position.current) < 0.5) goal = null;
        speed = 0;
      } else if (!drag) {
        speed += (cruise - speed) * (1 - Math.exp(-dt * 3));
        position.current += speed * dt;
      }
      draw();
      if (visible && (goal !== null || drag || cruise || Math.abs(speed) > 0.5)) frame = requestAnimationFrame(tick);
    }

    function wake() {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const on = new AbortController();
    const listen = <K extends keyof HTMLElementEventMap>(type: K, run: (e: HTMLElementEventMap[K]) => void, capture = false) =>
      el.addEventListener(type, run, { signal: on.signal, capture });

    listen("pointerenter", (e) => { if (e.pointerType === "mouse") over = true; });
    listen("pointerleave", () => { over = false; wake(); });
    listen("pointerdown", (e) => {
      dragged = false;
      if (e.button === 0) drag = { id: e.pointerId, x: e.clientX, from: position.current, at: e.timeStamp, lastX: e.clientX };
    });
    listen("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!dragged) {
        if (Math.abs(e.clientX - drag.x) < 6) return;
        dragged = true;
        goal = null;
        speed = 0;
        el.setPointerCapture(e.pointerId);
        el.dataset.drag = "";
      }
      const dt = Math.max((e.timeStamp - drag.at) / 1000, 0.001);
      speed = speed * 0.6 + ((drag.lastX - e.clientX) / u / dt) * 0.4;
      drag.at = e.timeStamp;
      drag.lastX = e.clientX;
      position.current = drag.from - (e.clientX - drag.x) / u;
      wake();
    });
    const drop = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // Si se frenó antes de soltar, no sale despedida.
      if (e.timeStamp - drag.at > 80 || still.matches) speed = 0;
      speed = Math.max(-1600, Math.min(1600, speed));
      drag = null;
      delete el.dataset.drag;
      wake();
    };
    listen("pointerup", drop);
    listen("pointercancel", drop);
    listen("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    listen("focusin", (e) => {
      const i = nodes.findIndex((n) => n.contains(e.target as Node));
      if (i < 0 || !(e.target as Element).matches(":focus-visible")) return;
      const to = position.current + wrap(i * PITCH - position.current);
      if (still.matches) { position.current = to; draw(); } else { goal = to; wake(); }
    });
    listen("focusout", () => wake());
    still.addEventListener("change", wake, { signal: on.signal });

    const size = new ResizeObserver(measure);
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    view.observe(el);
    measure();
    wake();

    return () => { on.abort(); size.disconnect(); view.disconnect(); cancelAnimationFrame(frame); };
  }, [paused, total]);

  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>Hoy tenés ganas de helado</h1>
        <p>La diferencia helada: artesanal y de Bahía Blanca. Tocá un sabor y armá tu pedido.</p>
      </div>
      {cards.length > 0 && (
        <div className="arc" ref={row} role="group" aria-label="Sabores para sumar a tu pedido">
          {cards.map((item, i) => {
            const repeat = i >= items.length;
            return (
              <button key={i} type="button" className="arc-card" data-dark={item.dark} tabIndex={repeat ? -1 : undefined} aria-hidden={repeat || undefined} style={{ "--flood": item.flood } as React.CSSProperties} onClick={() => onPick(item.id)}>
                <span className="arc-in">
                  <span className="arc-name">{item.name}{picked.includes(item.id) && <b aria-label=", en tu pedido"> ✓</b>}</span>
                  <Image src={item.photo} alt="" draggable={false} loading="eager" sizes="15rem" />
                </span>
              </button>
            );
          })}
        </div>
      )}
      <div className="hero-actions">
        <a className="button" href="#pedido">Armar mi pedido</a>
        {cards.length > 0 && (
          <button type="button" className="arc-pause" aria-pressed={paused} aria-label="Pausar el movimiento de los sabores" onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={paused ? "M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} /></svg>
          </button>
        )}
      </div>
    </section>
  );
}
