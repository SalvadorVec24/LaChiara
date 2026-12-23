"use client";

import { useState } from "react";
import type { Access, PanelStore } from "@/lib/panel";
import { storeName } from "@/lib/stores";
import Field, { checkForm } from "../Field";
import { Loading, useLoad, usePanel } from "./Shell";
import { useSubmit } from "./useSubmit";

type Issued = { email: string; password: string };

export default function AdminAccounts() {
  const { call } = usePanel();
  const accounts = useLoad<Access[]>("/api/v1/admin/accounts");
  const stores = useLoad<PanelStore[]>("/api/v1/admin/stores");
  const [editing, setEditing] = useState<number | "nuevo" | null>(null);
  const [issued, setIssued] = useState<Issued | null>(null);
  const { submit, sending, error } = useSubmit();
  if (!accounts.data || !stores.data) {
    return <Loading error={accounts.error ?? stores.error} retry={() => { accounts.reload(); stores.reload(); }} />;
  }

  const name = (id: string) => { const s = stores.data!.find((x) => x.id === id); return s ? storeName(s) : id; };
  if (editing) {
    return (
      <AccessForm key={editing} access={accounts.data.find((a) => a.id === editing)} stores={stores.data}
        onClose={() => setEditing(null)} onSaved={(i) => { setEditing(null); setIssued(i); accounts.reload(); }} />
    );
  }

  function reset(a: Access) {
    if (!confirm(`La clave actual de ${a.email} deja de funcionar. ¿Generar una nueva?`)) return;
    submit(() => call<{ password: string }>("POST", `/api/v1/admin/accounts/${a.id}/password`),
      ({ password }) => { setIssued({ email: a.email, password }); accounts.reload(); });
  }

  return (
    <div>
      <div className="panel-title">
        <h1>Accesos</h1>
        <button type="button" className="button" onClick={() => { setIssued(null); setEditing("nuevo"); }}>Dar acceso a un dueño</button>
      </div>
      <div role="status">
        {issued && (
          <div className="issued">
            <p>Clave temporal de {issued.email}:</p>
            <p><code>{issued.password}</code></p>
            <p>Pasásela por un medio seguro. No la vamos a volver a mostrar, y al entrar va a tener que cambiarla.</p>
          </div>
        )}
      </div>
      <p role="alert" className="error">{error}</p>
      {accounts.data.length === 0 && <p className="panel-empty">Todavía ningún dueño tiene acceso.</p>}
      <ul className="rows">
        {accounts.data.map((a) => (
          <li key={a.id}>
            <div>
              <h2>{a.email}</h2>
              <p className="hint">{a.storeIds.map(name).join("; ")}{!a.active ? ". Desactivado" : a.pending ? ". Todavía no cambió la clave temporal" : ""}</p>
            </div>
            <div className="row-actions">
              <button type="button" className="link" aria-label={`Editar ${a.email}`} onClick={() => { setIssued(null); setEditing(a.id); }}>Editar</button>
              <button type="button" className="link" aria-label={`Generar clave nueva para ${a.email}`} disabled={sending} onClick={() => reset(a)}>Generar clave nueva</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

type FormProps = { access?: Access; stores: PanelStore[]; onClose: () => void; onSaved: (issued: Issued | null) => void };

function AccessForm({ access, stores, onClose, onSaved }: FormProps) {
  const { call } = usePanel();
  const { submit, sending, error, errors } = useSubmit();
  const [missing, setMissing] = useState(false);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const storeIds = form.getAll("storeIds");
    setMissing(!storeIds.length);
    if (!checkForm(e.currentTarget) || !storeIds.length) return;
    const email = String(form.get("email") ?? "");
    if (access) submit(() => call("PUT", `/api/v1/admin/accounts/${access.id}`, { storeIds, active: form.get("active") === "on" }), () => onSaved(null));
    else submit(() => call<{ password: string }>("POST", "/api/v1/admin/accounts", { email, storeIds }), ({ password }) => onSaved({ email, password }));
  }

  return (
    <form className="panel-form" onSubmit={send} noValidate>
      <h1>{access ? access.email : "Dar acceso a un dueño"}</h1>
      {!access && <Field label="Email del dueño" name="email" type="email" autoComplete="off" spellCheck={false} maxLength={254} error={errors.email} data-missing="Ingresá el email del dueño" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />}
      <fieldset className="field">
        <legend>Sus locales</legend>
        <p role="alert" className="error">{missing ? "Elegí al menos un local" : ""}</p>
        <div className="store-checks">
          {stores.map((s) => (
            <label key={s.id} className="check"><input type="checkbox" name="storeIds" value={s.id} defaultChecked={access?.storeIds.includes(s.id)} /> {storeName(s)}</label>
          ))}
        </div>
      </fieldset>
      {access && <label className="check"><input type="checkbox" name="active" defaultChecked={access.active} /> Puede ingresar al panel</label>}
      <p role="alert" className="error">{error}</p>
      <p className="actions">
        <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : access ? "Guardar acceso" : "Crear acceso"}</button>
        <button type="button" className="button button-white" onClick={onClose}>Cancelar</button>
      </p>
    </form>
  );
}
