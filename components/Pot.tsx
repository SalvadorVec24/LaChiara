"use client";

import { useEffect, useRef, useState } from "react";
import type { Flavor } from "@/lib/api";
import { look } from "@/lib/tub-flavors";
import type { TubScene } from "@/lib/tub-scene";
import { Tub } from "./Art";

type Props = { flavors: Flavor[]; slots: number; /** de 0 (el pote más chico) a 1 */ size: number; onRemove?: (flavor: Flavor) => void; className?: string };

const SHARE = ["", "Todo", "½", "⅓", "¼"];

/** El pote que se llena con los sabores elegidos, en partes iguales. */
export default function Pot({ flavors, slots, size, onRemove, className = "" }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<TubScene | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [flat, setFlat] = useState(false); // sin WebGL: el dibujo simple

  // Se arma recién cuando se ve, y los sabores sumados desde otra sección caen cuando la persona llega hasta acá.
  useEffect(() => {
    const target = canvas.current;
    if (!target) return;
    let alive = true, loading = false;
    async function load() {
      loading = true;
      try {
        const [{ createTub }, logo] = await Promise.all([import("@/lib/tub-scene"), fetch("/logo.svg").then((r) => r.text())]);
        if (!alive) return;
        scene.current = createTub(target!, logo);
      } catch { /* queda el dibujo simple */ }
      if (!alive) return;
      if (scene.current) setReady(true); else setFlat(true);
    }
    const seen = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && !loading) load();
    }, { threshold: 0.35 });
    const sized = new ResizeObserver(() => scene.current?.resize());
    seen.observe(target);
    sized.observe(target);
    return () => { alive = false; seen.disconnect(); sized.disconnect(); scene.current?.dispose(); scene.current = null; };
  }, []);

  const key = flavors.map((f) => f.id).join();
  useEffect(() => {
    if (!ready || !visible) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scene.current?.set(flavors.map((f) => ({ id: f.id, ...look(f.name, f.color) })), 0.92 + 0.16 * size, still);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key resume los sabores
  }, [key, size, ready, visible]);

  return (
    <div className={`pot ${className}`}>
      {flat ? <Tub colors={flavors.map((f) => f.color)} slots={slots} /> : <canvas ref={canvas} aria-hidden="true" />}
      {onRemove && (flavors.length ? (
        <ul>
          {flavors.map((f) => (
            <li key={f.id}>
              <button type="button" onClick={() => onRemove(f)} aria-label={`Sacar ${f.name}`}>
                <b>{SHARE[flavors.length] ?? ""}</b> <span>{f.name}</span>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2 10 10M10 2 2 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </li>
          ))}
        </ul>
      ) : <p>Sumá un sabor y mirá cómo se llena el pote.</p>)}
    </div>
  );
}
