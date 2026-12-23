import type { Session } from "@/lib/panel";
import Field, { checkForm } from "../Field";
import type { Call } from "@/lib/session";
import { useSubmit } from "./useSubmit";

type Props = { call: Call; session: Session; onDone: (s: Session) => void; onCancel: () => void };

export default function Password({ call, session, onDone, onCancel }: Props) {
  const { submit, sending, error } = useSubmit();
  const first = session.mustChangePassword;

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    submit(() => call<Session>("POST", "/api/v1/session/password", Object.fromEntries(new FormData(e.currentTarget))), onDone);
  }

  return (
    <form className="panel-form" onSubmit={send} noValidate>
      <h1>{first ? "Elegí tu clave" : "Cambiar clave"}</h1>
      {first && <p>La que usaste es temporal. Elegí una que sólo sepas vos.</p>}
      <input type="email" name="username" autoComplete="username" value={session.email} readOnly hidden />
      <Field label={first ? "Clave temporal" : "Clave actual"} name="current" type="password" autoComplete="current-password" data-missing="Ingresá tu clave actual" />
      <Field label="Clave nueva" name="next" type="password" autoComplete="new-password" minLength={10} hint="Al menos 10 caracteres"
        data-missing="Ingresá una clave nueva" data-invalid="Usá al menos 10 caracteres" />
      <p role="alert" className="error">{error}</p>
      <p className="actions">
        <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : "Guardar clave"}</button>
        {!first && <button type="button" className="button button-white" onClick={onCancel}>Cancelar</button>}
      </p>
    </form>
  );
}
