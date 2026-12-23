"use client";

import { useState } from "react";
import { points, type Movement, type Prize } from "@/lib/points";
import Field, { checkForm } from "../Field";
import Movements from "./Movements";
import { Loading, useLoad, usePanel } from "./Shell";
import { useSubmit } from "./useSubmit";

export default function AdminPoints() {
  const prizes = useLoad<Prize[]>("/api/v1/admin/prizes");
  const movements = useLoad<Movement[]>("/api/v1/admin/points");
  const [editing, setEditing] = useState<number | "nuevo" | null>(null);
  if (!prizes.data || !movements.data) return <Loading error={prizes.error ?? movements.error} retry={() => { prizes.reload(); movements.reload(); }} />;
  if (editing) {
    return <PrizeForm prize={prizes.data.find((p) => p.id === editing)} onClose={(saved) => { setEditing(null); if (saved) prizes.reload(); }} />;
  }

  return (
    <div>
      <div className="panel-title">
        <h1>Puntos</h1>
        <button type="button" className="button" onClick={() => setEditing("nuevo")}>Sumar un premio</button>
        <p>Los clientes suman un punto cada $ 1.000 y los canjean por estos premios en cualquier local.</p>
      </div>
      {prizes.data.length === 0 && <p className="panel-empty">Todavía no hay premios: los clientes suman, pero no pueden canjear.</p>}
      <ul className="rows">
        {prizes.data.map((p) => (
          <li key={p.id}>
            <div><h2>{p.name}</h2><p className="hint">{points(p.points)}{!p.active && ", desactivado"}</p></div>
            <button type="button" className="link" aria-label={`Editar ${p.name}`} onClick={() => setEditing(p.id)}>Editar</button>
          </li>
        ))}
      </ul>
      <h2 className="panel-subtitle">Movimientos de todos los locales</h2>
      <Movements movements={movements.data} showStore />
    </div>
  );
}

function PrizeForm({ prize, onClose }: { prize?: Prize; onClose: (saved?: boolean) => void }) {
  const { call } = usePanel();
  const { submit, sending, error, errors } = useSubmit();

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const f = new FormData(e.currentTarget);
    const body = { name: f.get("name"), points: Number(f.get("points")), active: f.get("active") === "on" };
    submit(() => call(prize ? "PUT" : "POST", `/api/v1/admin/prizes${prize ? `/${prize.id}` : ""}`, body), () => onClose(true));
  }

  return (
    <form className="panel-form" onSubmit={save} noValidate>
      <h1>{prize ? prize.name : "Sumar un premio"}</h1>
      <Field label="Premio" name="name" autoComplete="off" maxLength={80} hint="Como lo va a leer el cliente, por ejemplo 1/4 kilo" defaultValue={prize?.name} error={errors.name} data-missing="Ingresá el premio" />
      <Field label="Puntos que cuesta" name="points" autoComplete="off" inputMode="numeric" pattern="[1-9][0-9]{0,5}" defaultValue={prize?.points} error={errors.points} data-missing="Ingresá los puntos" data-invalid="Ingresá un número entero, sin puntos ni comas" />
      <label className="check"><input type="checkbox" name="active" defaultChecked={prize?.active ?? true} /> Se puede canjear</label>
      <p role="alert" className="error">{error}</p>
      <p className="actions">
        <button type="submit" className="button" disabled={sending}>{sending ? "Guardando…" : "Guardar premio"}</button>
        <button type="button" className="button button-white" onClick={() => onClose()}>Cancelar</button>
      </p>
    </form>
  );
}
