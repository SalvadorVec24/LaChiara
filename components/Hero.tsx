"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { showcase, type Shown } from "@/lib/showcase";

type Item = Shown & { id: number };
type Props = { items: Item[]; picked: number[]; onPick: (id: number) => void };

const EVERY = 4500;

/** Dos potes entre dos palabras gigantes: una pasa por detrás y la otra por delante. Con cada sabor cambia el color de toda la portada. */
export default function Hero({ items, picked, onPick }: Props) {
  // Sin catálogo la portada se ve igual, pero no suma sabores.
  const slides: (Shown & { id?: number })[] = items.length ? items : showcase;
  const [{ now, before, back }, setView] = useState({ now: 0, before: -1, back: false });
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  const section = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;

  const show = (next: number, goBack = next < now) => { if (next !== now) setView({ now: next, before: now, back: goBack }); };

  // Avanza sola mientras se ve, salvo que la pausen, tengan el mouse o el foco encima, o prefieran menos movimiento.
  useEffect(() => {
    const el = section.current;
    if (!el || paused || over || count < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 });
    view.observe(el);
    const timer = setInterval(() => {
      if (visible && !document.hidden && !el.querySelector(":focus-visible")) setView((v) => ({ now: (v.now + 1) % count, before: v.now, back: false }));
    }, EVERY);
    return () => { clearInterval(timer); view.disconnect(); };
  }, [paused, over, count, now]);

  function drop(e: React.PointerEvent) {
    if (!start.current) return;
    const x = e.clientX - start.current.x;
    const y = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) show((now + (x < 0 ? 1 : count - 1)) % count, x > 0);
  }

  const current = slides[now];
  const added = current.id !== undefined && picked.includes(current.id);

  return (
    <section ref={section} className="hero" data-back={back || undefined} style={{ "--stage": current.stage } as React.CSSProperties}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setOver(true); }} onPointerLeave={() => setOver(false)}>
      <p className="hero-lead">La diferencia helada: artesanal y de Bahía Blanca.</p>

      <div className="hero-stage" onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={drop} onPointerCancel={() => { start.current = null; }}>
        <h1 lang="en"><span className="hero-ice">Ice-</span><span className="hero-cream">cream</span></h1>
        {slides.map((s, i) => (
          <div key={s.name} className="hero-pair" data-state={i === now ? "now" : i === before ? "before" : undefined} aria-hidden="true">
            <Image className="hero-cup-back" src={s.photo} alt="" draggable={false} loading="eager" sizes="(min-width: 60rem) 24vw, 36vw" />
            <Image className="hero-cup-front" src={s.photo} alt="" draggable={false} loading="eager" fetchPriority={i ? "low" : "high"} sizes="(min-width: 60rem) 30vw, 48vw" />
          </div>
        ))}
      </div>

      <div className="hero-flavor">
        <p key={now} className="hero-name">{current.name}</p>
        {current.id !== undefined
          ? <button type="button" className="button button-white" onClick={() => onPick(current.id!)}>{added ? "✓ Ver mi pedido" : "Sumar a mi pedido"}</button>
          : <a className="button button-white" href="#pedido">Armar mi pedido</a>}
      </div>

      <div className="hero-nav">
        <button type="button" className="hero-pause" aria-pressed={paused} aria-label="Pausar el cambio de sabores" onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={paused ? "M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z" : "M7 5h3.5v14H7zM13.500 5H17v14h-3.500z"} /></svg>
        </button>
        {slides.map((s, i) => (
          <button key={s.name} type="button" className="hero-dot" aria-label={`Ver ${s.name}`} aria-current={i === now || undefined} onClick={() => show(i)} />
        ))}
      </div>
    </section>
  );
}
