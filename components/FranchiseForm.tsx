"use client";

import { useEffect, useRef, useState } from "react";
import { post } from "@/lib/api";
import Field, { checkForm } from "./Field";
import PdfField from "./PdfField";

const MAX_LETTER = 4000;

/** La carta de quien quiere abrir una franquicia. Le llega por mail al dueño, que decide si acuerda una reunión. */
export default function FranchiseForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const inFlight = useRef(false); // el estado llega tarde para frenar un doble clic
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (done) heading.current?.focus(); }, [done]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current || !checkForm(e.currentTarget)) return;
    inFlight.current = true;
    setSending(true);
    setError("");
    const result = await post<null>("/api/v1/franchise-inquiries", new FormData(e.currentTarget));
    inFlight.current = false;
    setSending(false);
    if (result.ok) return setDone(true);
    setErrors(result.errors);
    setError(result.message);
  }

  if (done) {
    return (
      <section className="letter letter-done">
        <h2 ref={heading} tabIndex={-1}>Recibimos tu carta</h2>
        <p>Si nos interesa tu propuesta, te escribimos al email que nos dejaste para acordar una reunión.</p>
      </section>
    );
  }

  return (
    <form className="letter" onSubmit={submit} noValidate>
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
      <button type="submit" className="button" disabled={sending}>{sending ? "Enviando…" : "Enviar mi carta"}</button>
    </form>
  );
}
