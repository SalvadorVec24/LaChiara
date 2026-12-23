"use client";

import Link from "next/link";
import { useState } from "react";
import { post } from "@/lib/api";
import Field, { checkForm } from "./Field";
import { useSubmit } from "./panel/useSubmit";

/** Llega desde el mail. El código viaja después del #, así no queda en los registros de ningún servidor. */
export default function NewPassword() {
  const { submit, sending, error } = useSubmit();
  const [done, setDone] = useState(false);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const password = new FormData(e.currentTarget).get("password");
    submit(() => post("/api/v1/members/password-reset/confirm", { token: location.hash.slice(1), password }), () => setDone(true));
  }

  if (done) {
    return (
      <section className="panel-form" role="status">
        <h1>Tu clave ya cambió</h1>
        <p className="actions"><Link className="button" href="/mis-puntos">Ingresar</Link></p>
      </section>
    );
  }
  return (
    <form className="panel-form" onSubmit={send} noValidate>
      <h1>Elegí una clave nueva</h1>
      <Field label="Clave nueva" name="password" type="password" autoComplete="new-password" minLength={10} hint="Al menos 10 caracteres"
        data-missing="Ingresá una clave nueva" data-invalid="Usá al menos 10 caracteres" />
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : "Guardar clave"}</button>
      <p className="hint">Si el enlace venció, <Link href="/mis-puntos">pedí otro</Link>.</p>
    </form>
  );
}
