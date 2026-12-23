"use client";

import { useState } from "react";
import type { PanelStore } from "@/lib/panel";
import { storeName } from "@/lib/stores";
import Field, { checkForm } from "../Field";
import ContactFields from "./ContactFields";
import { Loading, useLoad, usePanel } from "./Shell";
import { useSubmit } from "./useSubmit";

export default function AdminStores() {
  const { data, error, reload } = useLoad<PanelStore[]>("/api/v1/admin/stores");
  const [editing, setEditing] = useState<string | null>(null); // id, o "nuevo"
  const [saved, setSaved] = useState("");
  if (!data) return <Loading error={error} retry={reload} />;

  const close = (message = "") => { setEditing(null); setSaved(message); if (message) reload(); };
  const edited = data.find((s) => s.id === editing);
  if (editing) return <StoreForm key={editing} store={edited} onClose={close} />;

  return (
    <div>
      <div className="panel-title">
        <h1>Locales</h1>
        <button type="button" className="button" onClick={() => { setSaved(""); setEditing("nuevo"); }}>Sumar un local</button>
      </div>
      <p role="status" className="saved">{saved}</p>
      <ul className="rows">
        {data.map((s) => (
          <li key={s.id}>
            <div>
              <h2>{storeName(s)}</h2>
              <p className="hint">{[s.province, !s.active && "oculto en el sitio", !s.address && "falta la dirección", !s.whatsapp && "falta el WhatsApp", !s.jobsEmail && "falta el email"].filter(Boolean).join(", ")}</p>
            </div>
            <button type="button" className="link" aria-label={`Editar ${storeName(s)}`} onClick={() => { setSaved(""); setEditing(s.id); }}>Editar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StoreForm({ store, onClose }: { store?: PanelStore; onClose: (message?: string) => void }) {
  const { call } = usePanel();
  const { submit, sending, error, errors } = useSubmit();

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const number = (v: string) => (v.trim() ? Number(v.replace(",", ".")) : null);
    submit(
      () => call<PanelStore>(store ? "PUT" : "POST", `/api/v1/admin/stores${store ? `/${store.id}` : ""}`,
        { ...f, lat: number(f.lat), lng: number(f.lng), active: f.active === "on" }),
      (s) => onClose(`Guardamos ${storeName(s)}.`),
    );
  }

  return (
    <form className="panel-form" onSubmit={send} noValidate>
      <h1>{store ? storeName(store) : "Sumar un local"}</h1>
      <div className="two">
        <Field label="Ciudad" name="city" maxLength={80} defaultValue={store?.city} error={errors.city} data-missing="Ingresá la ciudad" />
        <Field label="Provincia" name="province" maxLength={40} defaultValue={store?.province} error={errors.province} data-missing="Ingresá la provincia" />
      </div>
      <Field label="Dirección" name="address" optional maxLength={160} defaultValue={store?.address ?? ""} error={errors.address} />
      <p className="hint">Para la ubicación, en Google Maps hacé clic derecho sobre el local y copiá los dos números: el primero es la latitud.</p>
      <div className="two">
        <Field label="Latitud" name="lat" inputMode="text" pattern="\s*-\d+([.,]\d+)?\s*" defaultValue={store?.lat} error={errors.lat} data-missing="Ingresá la latitud" data-invalid="Tiene que ser como -38.7183" />
        <Field label="Longitud" name="lng" inputMode="text" pattern="\s*-\d+([.,]\d+)?\s*" defaultValue={store?.lng} error={errors.lng} data-missing="Ingresá la longitud" data-invalid="Tiene que ser como -62.2663" />
      </div>
      <ContactFields store={store} errors={errors} />
      <label className="check"><input type="checkbox" name="active" defaultChecked={store?.active ?? true} /> Mostrar en el sitio</label>
      <p role="alert" className="error">{error}</p>
      <p className="actions">
        <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : "Guardar local"}</button>
        <button type="button" className="button button-white" onClick={() => onClose()}>Cancelar</button>
      </p>
    </form>
  );
}
