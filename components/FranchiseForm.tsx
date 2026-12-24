"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { post } from "@/lib/api";
import Envelope, { type Letter } from "./Envelope";
import Field, { checkForm } from "./Field";
import PdfField from "./PdfField";

const MAX_LETTER = 4000;

/** La carta de quien quiere abrir una franquicia. Le llega por mail al dueño, que decide si acuerda una reunión. */
export default function FranchiseForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [stage, setStage] = useState<"write" | "envelope" | "leaving" | "done">("write");
  const [letter, setLetter] = useState<Letter | null>(null);
  const inFlight = useRef(false); // el estado llega tarde para frenar un doble clic
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (stage === "done") heading.current?.focus(); }, [stage]);

  function pack(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name)).trim();
    setLetter({ text: value("letter"), name: `${value("firstName")} ${value("lastName")}`, city: value("city") });
    setError("");
    setStage("envelope");
  }

  /** Vuelve a la hoja con todo lo escrito. Si el servidor rechazó un dato, queda a la vista. */
  function reopen(field = "letter") {
    setStage("write");
    requestAnimationFrame(() => (form.current?.elements.namedItem(field) as HTMLElement | null)?.focus());
  }

  async function send() {
    if (inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setError("");
    const result = await post<null>("/api/v1/franchise-inquiries", new FormData(form.current!));
    inFlight.current = false;
    setSending(false);
    if (result.ok) {
      setStage("leaving");
      setTimeout(() => setStage("done"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1700);
      return;
    }
    setErrors(result.errors);
    setError(result.message);
    const wrong = Object.keys(result.errors)[0];
    if (wrong) reopen(wrong);
  }

  if (stage === "done") {
    return (
      <section className="letter-done">
        <h2 ref={heading} tabIndex={-1}>Recibimos tu carta</h2>
        <p>Si nos interesa tu propuesta, te escribimos al email que nos dejaste para acordar una reunión.</p>
        <Link className="button" href="/">Volver al inicio</Link>
      </section>
    );
  }

  return (
    <>
    {stage !== "write" && <Envelope letter={letter!} sending={sending} leaving={stage === "leaving"} error={error} onSend={send} onBack={() => reopen()} />}
    <form className="letter" ref={form} hidden={stage !== "write"} onSubmit={pack} noValidate>
      <Field as="textarea" label="Carta de presentación" name="letter" rows={9} maxLength={MAX_LETTER}
        hint="Quién sos, a qué te dedicás y por qué querés abrir una La Chiara" error={errors.letter} data-missing="Escribí tu carta de presentación" />
      <Field label="Ciudad y provincia" name="city" maxLength={120} hint="Dónde te gustaría abrirla" error={errors.city} data-missing="Contanos en qué ciudad la abrirías" />
      <PdfField label="Adjunto" name="attachment" subject="El adjunto" hint="Un plan, fotos del local o tu CV. En PDF, hasta 5 MB" error={errors.attachment} />
      <h2>Tus datos</h2>
      <div className="two">
        <Field label="Nombre" name="firstName" autoComplete="given-name" maxLength={80} error={errors.firstName} data-missing="Ingresá tu nombre" />
        <Field label="Apellido" name="lastName" autoComplete="family-name" maxLength={80} error={errors.lastName} data-missing="Ingresá tu apellido" />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email}
        data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
      <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" pattern="[0-9+\(\)\-\s]{8,30}" maxLength={30} hint="Con código de área" error={errors.phone}
        data-missing="Ingresá un teléfono" data-invalid="Ingresá un teléfono válido, con código de área" />
      <p className="hint">Usamos tus datos sólo para evaluar tu propuesta y contestarte.</p>
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button">Meter en el sobre</button>
    </form>
    </>
  );
}
