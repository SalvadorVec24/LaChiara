"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import bananita from "@/assets/sabores/bananita.webp";
import chocolate from "@/assets/sabores/chocolate.webp";
import frutilla from "@/assets/sabores/frutilla.webp";
import pistacho from "@/assets/sabores/pistacho.webp";
import { post } from "@/lib/api";
import type { Store } from "@/lib/stores";
import Field from "./Field";
import PdfField from "./PdfField";
import StoreOptions from "./StoreOptions";

/** Qué campos van en cada paso: si el servidor rechaza uno, se vuelve a ese paso. */
const STEPS = [["firstName", "lastName"], ["storeId", "email", "phone"], ["message", "cv"]];
const LAST = STEPS.length - 1;
/** La "foto" de la credencial: un helado por paso y otro al terminar. */
const PORTRAITS = [frutilla, pistacho, chocolate, bananita];

/** Postulación en tres pasos. La credencial se completa con lo que la persona escribe. */
export default function JobForm({ stores }: { stores: Store[] }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [storeId, setStoreId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const inFlight = useRef(false); // el estado llega tarde para frenar un doble clic
  const moved = useRef(false);
  const area = useRef<HTMLDivElement>(null);

  // Al cambiar de paso, el foco va a la pregunta nueva; al entrar a la página, no se toca.
  useEffect(() => {
    if (moved.current) area.current?.querySelector<HTMLElement>("[data-now] h2")?.focus();
  }, [step, done]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (inFlight.current) return;
    const fields = [...form.querySelectorAll<HTMLInputElement>("[data-now] :is(input, select, textarea)")];
    const wrong = fields.filter((f) => !f.checkValidity());
    if (wrong.length) return wrong[0].focus();
    if (step < LAST) return go(step + 1);

    inFlight.current = true;
    setSending(true);
    setError("");
    const result = await post<null>("/api/v1/job-applications", new FormData(form));
    inFlight.current = false;
    setSending(false);
    if (result.ok) {
      moved.current = true;
      return setDone(true);
    }
    setErrors(result.errors);
    setError(result.message);
    const at = STEPS.findIndex((names) => names.some((n) => result.errors[n]));
    if (at >= 0 && at !== step) go(at);
  }

  const first = name.trim();
  const city = stores.find((s) => s.id === storeId)?.city;
  const now = (i: number) => ({ "data-now": i === step ? "" : undefined, hidden: i !== step });

  return (
    <div className="wrap team-grid" data-started={step > 0 || done || undefined}>
      <h1>Sumate a nuestro equipo</h1>

      <div className="badge-hang" aria-hidden="true">
        <div className="badge" key={done ? "listo" : step}>
          <span className="badge-photo"><Image src={PORTRAITS[done ? LAST + 1 : step]} alt="" loading="eager" sizes="12rem" /></span>
          <div className="badge-text">
            <p>Hola, soy</p>
            <p className="badge-name" data-empty={!first || undefined} data-long={first.length > 9 || undefined}>{first}</p>
            <p className="badge-place">{city ?? "La Chiara"}</p>
          </div>
        </div>
      </div>

      <div className="team-form" ref={area}>
        {done ? (
          <div data-now="">
            <h2 tabIndex={-1}>¡Gracias, {first}!</h2>
            <p>Recibimos tu CV y lo vamos a evaluar. Si tu perfil va con lo que buscamos, te escribimos al email que nos dejaste para acordar una reunión.</p>
            <Link className="button" href="/">Volver al inicio</Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="team-steps">Paso {step + 1} de {STEPS.length}</p>

            <div {...now(0)}>
              <h2 tabIndex={-1}>¿Cómo te llamás?</h2>
              <p className="team-hint">Escribilo y mirá tu credencial. Son tres pasos cortos: tené tu CV a mano.</p>
              <div className="two">
                <Field label="Nombre" name="firstName" autoComplete="given-name" maxLength={80} error={errors.firstName} data-missing="Ingresá tu nombre" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
                <Field label="Apellido" name="lastName" autoComplete="family-name" maxLength={80} error={errors.lastName} data-missing="Ingresá tu apellido" />
              </div>
            </div>

            <div {...now(1)}>
              <h2 tabIndex={-1}>¿Dónde te gustaría trabajar?</h2>
              <p className="team-hint">Tu postulación le llega a quien atiende ese local.</p>
              <Field as="select" label="Local" name="storeId" defaultValue="" error={errors.storeId} data-missing="Elegí en qué local te gustaría trabajar" onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStoreId(e.target.value)}>
                <option value="">Elegí un local</option>
                <StoreOptions stores={stores} />
              </Field>
              <div className="two">
                <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email}
                  data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
                <Field label="Teléfono con código de área" name="phone" type="tel" autoComplete="tel" pattern="[0-9+\(\)\-\s]{8,30}" maxLength={30} error={errors.phone}
                  data-missing="Ingresá un teléfono" data-invalid="Ingresá un teléfono válido, con código de área" />
              </div>
            </div>

            <div {...now(2)}>
              <h2 tabIndex={-1}>Contanos de vos</h2>
              <p className="team-hint">Usamos tus datos sólo para evaluar tu postulación.</p>
              <Field as="textarea" label="Sobre vos" name="message" rows={3} maxLength={2000} hint="Qué te gustaría hacer, tu experiencia y qué horarios tenés" error={errors.message} data-missing="Contanos algo sobre vos" />
              <PdfField label="Tu CV" name="cv" subject="El CV" hint="En PDF, hasta 5 MB" missing="Adjuntá tu CV en PDF" error={errors.cv} />
            </div>

            <p role="alert" className="error">{error}</p>
            <div className="team-actions">
              <button type="submit" className="button" disabled={sending}>{step < LAST ? "Seguir" : sending ? "Enviando…" : "Enviar postulación"}</button>
              {step > 0 && <button type="button" className="team-back" disabled={sending} onClick={() => go(step - 1)}>Volver</button>}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
