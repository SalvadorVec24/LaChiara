"use client";

import { useEffect, useRef, useState } from "react";
import { post } from "@/lib/api";
import type { Store } from "@/lib/stores";
import Field, { checkForm } from "./Field";
import PdfField from "./PdfField";
import StoreOptions from "./StoreOptions";

export default function JobForm({ stores }: { stores: Store[] }) {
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
    const result = await post<null>("/api/v1/job-applications", new FormData(e.currentTarget));
    inFlight.current = false;
    setSending(false);
    if (result.ok) return setDone(true);
    setErrors(result.errors);
    setError(result.message);
  }

  if (done) {
    return (
      <section className="done">
        <h2 ref={heading} tabIndex={-1}>Recibimos tu postulación</h2>
        <p>Si hay un puesto para vos, te vamos a contactar al teléfono o al email que nos dejaste.</p>
      </section>
    );
  }

  return (
    <form className="job-form" onSubmit={submit} noValidate>
      <Field as="select" label="Local" name="storeId" hint="Tu postulación le llega a quien lo atiende" defaultValue="" error={errors.storeId} data-missing="Elegí en qué local te gustaría trabajar">
        <option value="">Elegí dónde te gustaría trabajar</option>
        <StoreOptions stores={stores} />
      </Field>
      <div className="two">
        <Field label="Nombre" name="firstName" autoComplete="given-name" maxLength={80} error={errors.firstName} data-missing="Ingresá tu nombre" />
        <Field label="Apellido" name="lastName" autoComplete="family-name" maxLength={80} error={errors.lastName} data-missing="Ingresá tu apellido" />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email}
        data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
      <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" pattern="[0-9+\(\)\-\s]{8,30}" maxLength={30} hint="Con código de área" error={errors.phone}
        data-missing="Ingresá un teléfono" data-invalid="Ingresá un teléfono válido, con código de área" />
      <Field as="textarea" label="Contanos sobre vos" name="message" rows={5} maxLength={2000} hint="Qué te gustaría hacer, tu experiencia y qué horarios tenés" error={errors.message} data-missing="Contanos algo sobre vos" />
      <PdfField label="CV" name="cv" subject="El CV" hint="En PDF, hasta 5 MB" missing="Adjuntá tu CV en PDF" error={errors.cv} />
      <p className="hint">Usamos tus datos sólo para evaluar tu postulación.</p>
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button" disabled={sending}>{sending ? "Enviando…" : "Enviar postulación"}</button>
    </form>
  );
}
