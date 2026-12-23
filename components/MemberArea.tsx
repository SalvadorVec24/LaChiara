"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { money, post } from "@/lib/api";
import { home, when, type Session } from "@/lib/panel";
import { points, spokenCode, type Member, type Prize } from "@/lib/points";
import { SESSION, send } from "@/lib/session";
import Field, { checkForm } from "./Field";
import Nota from "./Nota";
import Login from "./panel/Login";
import { useSubmit } from "./panel/useSubmit";

export default function MemberArea({ prizes }: { prizes: Prize[] }) {
  const [session, setSession] = useState<Session | null>();
  const [member, setMember] = useState<Member | null>(null);
  const [error, setError] = useState("");
  const [round, setRound] = useState(0);
  const isMember = session?.role === "CLIENTE";

  useEffect(() => {
    let gone = false;
    send<Session | null>("GET", SESSION).then((r) => {
      if (gone) return;
      if (r.ok) setSession(r.data);
      else setError(r.message);
    });
    return () => { gone = true; };
  }, [round]);

  useEffect(() => {
    if (!isMember) return;
    let gone = false;
    send<Member>("GET", "/api/v1/member").then((r) => {
      if (gone) return;
      if (r.ok) setMember(r.data);
      else if (r.status === 401) setSession(null);
      else setError(r.message);
    });
    return () => { gone = true; };
  }, [isMember, round]);

  async function logout() {
    const r = await send("DELETE", SESSION);
    if (r.ok) { setSession(null); setMember(null); setError(""); }
    else setError(r.message);
  }

  if (error) {
    return (
      <div className="notice" role="alert">
        <p>{error}</p>
        <p className="actions"><button type="button" className="button" onClick={() => { setError(""); setRound(round + 1); }}>Probar de nuevo</button></p>
      </div>
    );
  }
  if (session && !isMember) {
    return <p className="notice">Ingresaste con una cuenta del personal. <Link href={home[session.role]}>Ir al panel</Link> o <button type="button" className="link" onClick={logout}>salir</button>.</p>;
  }
  if (session === undefined || (session && !member)) return <p className="panel-empty" role="status">Cargando…</p>;

  return (
    <div className="member-grid">
      {member ? (
        <section className="member-card" aria-label="Tu tarjeta de puntos">
          <p>Hola, {member.name}</p>
          <p className="member-points"><strong>{member.points.toLocaleString("es-AR")}</strong> {member.points === 1 ? "punto" : "puntos"}</p>
          <p>Te faltan {money(member.pesosToNext)} para sumar otro.</p>
          <div className="member-code">
            <p>Tu código</p>
            <strong>{spokenCode(member.code)}</strong>
            <p>Decilo en el mostrador al comprar o al canjear.</p>
          </div>
        </section>
      ) : <Access onDone={setSession} />}

      <section>
        <h2>Qué podés canjear</h2>
        {prizes.length === 0 && <p className="panel-empty">Estamos armando los premios.</p>}
        <ul className="prizes">
          {prizes.map((p) => (
            <li key={p.id} data-ready={(member && member.points >= p.points) || undefined}>
              <strong>{p.name}</strong>
              <span>{points(p.points)}</span>
              {member && <span className="hint">{member.points >= p.points ? "Ya te alcanza" : `Te faltan ${points(p.points - member.points)}`}</span>}
            </li>
          ))}
        </ul>
        {prizes.length === 0 && <Nota>falta definir qué se canjea y con cuántos puntos. Se carga en Administración, Puntos.</Nota>}

        {member && (
          <>
            <h2>Movimientos</h2>
            {member.movements.length === 0 && <p className="panel-empty">Tu primera compra va a aparecer acá.</p>}
            <ul className="moves">
              {member.movements.map((m) => (
                <li key={m.id} data-voided={m.voided || undefined}>
                  <div><strong>{m.pesos !== null ? "Compra" : m.prize}</strong><p className="hint">{m.store}, {when(m.createdAt)}{m.voided && ", anulado"}</p></div>
                  <span>{m.pesos !== null ? money(m.pesos) : `−${points(m.points!)}`}</span>
                </li>
              ))}
            </ul>
            <button type="button" className="link" onClick={logout}>Salir de mi cuenta</button>
          </>
        )}
      </section>
    </div>
  );
}

function Access({ onDone }: { onDone: (s: Session) => void }) {
  const [mode, setMode] = useState<"alta" | "ingreso" | "olvido">("alta");
  if (mode === "ingreso") {
    return (
      <Login call={send} onDone={onDone} heading={<h2>Ingresá</h2>}>
        <p className="row-actions">
          <button type="button" className="link" onClick={() => setMode("olvido")}>Olvidé mi clave</button>
          <button type="button" className="link" onClick={() => setMode("alta")}>Crear una cuenta</button>
        </p>
      </Login>
    );
  }
  return mode === "olvido" ? <Forgot onBack={() => setMode("ingreso")} /> : <Register onDone={onDone} onLogin={() => setMode("ingreso")} />;
}

function Register({ onDone, onLogin }: { onDone: (s: Session) => void; onLogin: () => void }) {
  const { submit, sending, error, errors } = useSubmit();

  function register(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const { name, email, password } = Object.fromEntries(new FormData(e.currentTarget));
    submit(async () => {
      const created = await post("/api/v1/members", { name, email, password });
      return created.ok ? send<Session>("POST", SESSION, { email, password }) : created;
    }, onDone);
  }

  return (
    <form className="panel-form" onSubmit={register} noValidate>
      <h2>Creá tu cuenta</h2>
      <Field label="Nombre" name="name" autoComplete="name" maxLength={80} error={errors.name} data-missing="Ingresá tu nombre" />
      <Field label="Email" name="email" type="email" autoComplete="username" spellCheck={false} maxLength={254} error={errors.email} data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
      <Field label="Clave" name="password" type="password" autoComplete="new-password" minLength={10} enterKeyHint="done" hint="Al menos 10 caracteres" error={errors.password} data-missing="Elegí una clave" data-invalid="Usá al menos 10 caracteres" />
      <p role="alert" className="error">{error}</p>
      <button type="submit" className="button" disabled={sending}>{sending ? "Creando…" : "Crear cuenta"}</button>
      <p className="hint">Usamos tu nombre y tu email sólo para tus puntos.</p>
      <button type="button" className="link" onClick={onLogin}>Ya tengo cuenta</button>
    </form>
  );
}

function Forgot({ onBack }: { onBack: () => void }) {
  const { submit, sending, error } = useSubmit();
  const [sent, setSent] = useState(false);

  function ask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkForm(e.currentTarget)) return;
    const email = new FormData(e.currentTarget).get("email");
    submit(() => post("/api/v1/members/password-reset", { email }), () => setSent(true));
  }

  return (
    <form className="panel-form" onSubmit={ask} noValidate>
      <h2>Recuperá tu clave</h2>
      {sent
        ? <p role="status">Si hay una cuenta con ese email, te mandamos un enlace para elegir otra clave. Sirve durante una hora. Fijate también en el correo no deseado.</p>
        : (
          <>
            <Field label="Email" name="email" type="email" autoComplete="username" spellCheck={false} data-missing="Ingresá tu email" data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
            <p role="alert" className="error">{error}</p>
            <button type="submit" className="button" disabled={sending}>{sending ? "Enviando…" : "Mandarme el enlace"}</button>
          </>
        )}
      <p><button type="button" className="link" onClick={onBack}>Volver a ingresar</button></p>
    </form>
  );
}
