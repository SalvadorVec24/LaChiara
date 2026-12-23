"use client";

import { useState } from "react";
import type { PanelStore } from "@/lib/panel";
import { storeName } from "@/lib/stores";
import { checkForm } from "../Field";
import ContactFields from "./ContactFields";
import { usePanel } from "./Shell";
import { useSubmit } from "./useSubmit";

export default function StoreContact() {
  const { store } = usePanel();
  return <Form key={store.id} />;
}

function Form() {
  const { store, session, setSession, call } = usePanel();
  const { submit, sending, error, errors } = useSubmit();
  const [saved, setSaved] = useState(false);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(false);
    if (!checkForm(e.currentTarget)) return;
    submit(
      () => call<PanelStore>("PUT", `/api/v1/panel/stores/${store.id}`, Object.fromEntries(new FormData(e.currentTarget))),
      (updated) => {
        setSession({ ...session, stores: session.stores.map((s) => (s.id === updated.id ? updated : s)) });
        setSaved(true);
      },
    );
  }

  return (
    <form className="panel-form" onSubmit={send} onInput={() => setSaved(false)} noValidate>
      <h1>Mi local</h1>
      <p>{storeName(store)}, {store.province}. Si cambió la dirección, avisale a la administración.</p>
      <ContactFields store={store} errors={errors} />
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : "Guardar cambios"}</button>
      <div role="status">
        {saved && (
          <p className="saved">
            Guardado. En el sitio puede tardar un par de minutos en verse.
            {store.whatsapp && <> <a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noopener noreferrer">Probar el número en WhatsApp</a></>}
          </p>
        )}
      </div>
    </form>
  );
}
