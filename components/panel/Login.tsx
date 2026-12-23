import type { Session } from "@/lib/panel";
import Field, { checkForm } from "../Field";
import type { Call } from "@/lib/session";
import { useSubmit } from "./useSubmit";

type Props = { call: Call; onDone: (s: Session) => void; heading: React.ReactNode; children: React.ReactNode };

export default function Login({ call, onDone, heading, children }: Props) {
  const { submit, sending, error } = useSubmit();

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    submit(() => call<Session>("POST", "/api/v1/session", Object.fromEntries(new FormData(e.currentTarget))), onDone);
  }

  return (
    <form className="panel-form" onSubmit={send} noValidate>
      {heading}
      <Field label="Email" name="email" type="email" autoComplete="username" spellCheck={false} data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
      <Field label="Clave" name="password" type="password" autoComplete="current-password" enterKeyHint="done" data-missing="Ingresá tu clave" />
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button" disabled={sending}>{sending ? "Ingresando…" : "Ingresar"}</button>
      {children}
    </form>
  );
}
