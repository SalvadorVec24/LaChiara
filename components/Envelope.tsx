"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { showcase } from "@/lib/showcase";

const STAMPS = [1, 3, 6, 0].map((i) => showcase[i]);
const PACKING = 3300; // lo que tarda en doblarse, entrar y cerrarse: ver "pack" en globals.css

export type Letter = { text: string; name: string; city: string };
type Props = { letter: Letter; sending: boolean; leaving: boolean; error: string; onSend: () => void; onBack: () => void };

/** La carta se dobla, entra al sobre y el sobre se da vuelta. Después se pega una estampilla, tocándola o arrastrándola, y se manda. */
export default function Envelope({ letter, sending, leaving, error, onSend, onBack }: Props) {
  const [packed, setPacked] = useState(false);
  const [stamp, setStamp] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const from = useRef<DOMRect | null>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  useLayoutEffect(() => { box.current?.scrollIntoView({ block: "center", behavior: "instant" }); }, []);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setPacked(true), still ? 0 : PACKING);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { if (packed) heading.current?.focus({ preventScroll: true }); }, [packed]);

  // La estampilla viaja desde donde estaba hasta su lugar en el sobre.
  useLayoutEffect(() => {
    const start = from.current;
    const el = slot.current?.firstElementChild;
    from.current = null;
    if (!start || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = el.getBoundingClientRect();
    el.animate([
      { transform: `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${start.width / end.width})`, transformOrigin: "0 0" },
      { transform: "scale(1.12)", transformOrigin: "0 0", offset: 0.75 },
      { transform: "none", transformOrigin: "0 0" },
    ], { duration: 480, easing: "cubic-bezier(.3, .8, .3, 1)" });
  }, [stamp]);

  function stick(i: number, el: HTMLElement) {
    if (i === stamp) return;
    from.current = el.getBoundingClientRect();
    setStamp(i);
  }

  function release(e: React.PointerEvent<HTMLButtonElement>, i: number) {
    if (!drag.current?.moved) return;
    const el = e.currentTarget;
    const target = front.current!.getBoundingClientRect();
    if (e.clientX > target.left && e.clientX < target.right && e.clientY > target.top && e.clientY < target.bottom) stick(i, el);
    el.style.translate = "";
    delete el.dataset.drag;
  }

  const chosen = STAMPS[stamp];

  return (
    <div className="post" ref={box} data-packed={packed || undefined} data-leaving={leaving || undefined}>
      <div className="post-scene">
        <div className="post-top">
          {packed ? (
            <>
              <h2 ref={heading} tabIndex={-1}>{chosen ? "Lista para salir" : "Falta la estampilla"}</h2>
              <p>{chosen ? "Revisá el sobre y mandala." : "Tocá una o arrastrala hasta el sobre."}</p>
              <div className="stamps" role="group" aria-label="Estampillas">
                {STAMPS.map((s, i) => (
                  <button key={s.name} type="button" className="stamp" aria-label={`Estampilla de ${s.name}`} aria-pressed={i === stamp} disabled={sending}
                    style={{ "--sello": s.flood } as React.CSSProperties}
                    onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, moved: false }; e.currentTarget.setPointerCapture(e.pointerId); }}
                    onPointerMove={(e) => {
                      const d = drag.current;
                      if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                      const [x, y] = [e.clientX - d.x, e.clientY - d.y];
                      if (!d.moved && Math.hypot(x, y) < 6) return;
                      d.moved = true;
                      e.currentTarget.dataset.drag = "";
                      e.currentTarget.style.translate = `${x}px ${y}px`;
                    }}
                    onPointerUp={(e) => release(e, i)}
                    onPointerCancel={(e) => { e.currentTarget.style.translate = ""; delete e.currentTarget.dataset.drag; }}
                    onClick={(e) => { if (!drag.current?.moved) stick(i, e.currentTarget); drag.current = null; }}>
                    <Image src={s.photo} alt="" draggable={false} sizes="6rem" />
                  </button>
                ))}
              </div>
            </>
          ) : <p role="status" className="sr-only">Guardando tu carta en el sobre</p>}
        </div>

        <div className="env">
          <div className="env-back" aria-hidden="true">
            <div className="env-flap" />
            <div className="paper">
              {[0, 1, 2].map((i) => <div key={i} className="paper-fold"><p style={{ "--i": i } as React.CSSProperties}>{letter.text}</p></div>)}
            </div>
            <div className="env-pocket" />
          </div>
          <div className="env-front" ref={front}>
            <p className="env-from">{letter.name}<br />{letter.city}</p>
            <p className="env-to">Para el dueño de<strong>La Chiara</strong>Bahía Blanca</p>
            <span className="env-slot" ref={slot}>
              {chosen && <span key={stamp} className="stamp" style={{ "--sello": chosen.flood } as React.CSSProperties}><Image src={chosen.photo} alt="" sizes="6rem" /></span>}
              <svg className="postmark" viewBox="0 0 120 60" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="32" cy="30" r="25" /><circle cx="32" cy="30" r="17" /><path d="M58 14q10-7 20 0t20 0t20 0M60 25q10-7 20 0t20 0t18 0M60 36q10-7 20 0t20 0t18 0M58 47q10-7 20 0t20 0t20 0" /></g></svg>
            </span>
          </div>
        </div>
      </div>

      <p role="alert" className="error">{error}</p>
      <div className="post-actions" inert={!packed || leaving}>
        {chosen && <button type="button" className="button" disabled={sending} onClick={onSend}>{sending ? "Enviando…" : "Enviar mi carta"}</button>}
        <button type="button" className="link-button" disabled={sending} onClick={onBack}>Volver a la carta</button>
      </div>
    </div>
  );
}
