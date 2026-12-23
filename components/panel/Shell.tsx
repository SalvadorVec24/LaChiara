"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { home, type PanelStore, type Session, type StaffRole } from "@/lib/panel";
import { SESSION, send, type Call } from "@/lib/session";
import { storeName } from "@/lib/stores";
import Login from "./Login";
import Password from "./Password";

type Panel = { session: Session; store: PanelStore; call: Call; setSession: (s: Session | null) => void };
const Context = createContext<Panel | null>(null);
export const usePanel = () => useContext(Context)!;

const tabs: Record<StaffRole, { href: string; label: string }[]> = {
  FRANQUICIA: [
    { href: "/panel", label: "Pedir stock" },
    { href: "/panel/pedidos", label: "Mis pedidos" },
    { href: "/panel/puntos", label: "Puntos" },
    { href: "/panel/local", label: "Mi local" },
  ],
  ADMIN: [
    { href: "/administracion", label: "Pedidos de stock" },
    { href: "/administracion/demanda", label: "Demanda" },
    { href: "/administracion/puntos", label: "Puntos" },
    { href: "/administracion/locales", label: "Locales" },
    { href: "/administracion/accesos", label: "Accesos" },
  ],
};

/** Datos del backend para una pantalla del panel. */
export function useLoad<T>(path: string) {
  const { call } = usePanel();
  const [state, setState] = useState<{ path: string; data?: T; error?: string }>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    let gone = false;
    call<T>("GET", path).then((r) => { if (!gone) setState(r.ok ? { path, data: r.data } : { path, error: r.message }); });
    return () => { gone = true; };
  }, [call, path, round]);
  const current = state?.path === path ? state : undefined;
  const reload = useCallback(() => setRound((n) => n + 1), []);
  return { data: current?.data, error: current?.error, reload };
}

export function Loading({ error, retry }: { error?: string; retry: () => void }) {
  if (!error) return <p className="panel-empty" role="status">Cargando…</p>;
  return (
    <div className="notice" role="alert">
      <p>{error}</p>
      <p className="actions"><button type="button" className="button" onClick={retry}>Probar de nuevo</button></p>
    </div>
  );
}

/** Marco del panel: pide el ingreso, manda a cada rol a su sección y muestra su menú. */
export default function Shell({ area, children }: { area: StaffRole; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<Session | null>();
  const [error, setError] = useState("");
  const [round, setRound] = useState(0);
  const [storeId, setStoreId] = useState("");
  const [changing, setChanging] = useState(false);

  const call = useCallback<Call>(async <T,>(method: Parameters<Call>[0], path: string, body?: object) => {
    const result = await send<T>(method, path, body);
    if (!result.ok && result.status === 401 && path !== SESSION) setSession(null); // venció o la cerraron
    return result;
  }, []);

  useEffect(() => {
    let gone = false;
    send<Session | null>("GET", SESSION).then((r) => {
      if (gone) return;
      if (r.ok) setSession(r.data);
      setError(r.ok ? "" : r.message);
    });
    return () => { gone = true; };
  }, [round]);

  const misplaced = session && session.role !== area;
  useEffect(() => { if (misplaced) router.replace(home[session.role]); }, [misplaced, session, router]);

  async function logout() {
    const result = await call("DELETE", SESSION);
    if (result.ok) { setSession(null); setChanging(false); }
    else setError(result.message);
  }

  let content: React.ReactNode;
  if (session === undefined) content = <Loading error={error} retry={() => { setError(""); setRound(round + 1); }} />;
  else if (session === null) content = (
    <Login call={call} onDone={setSession} heading={<h1>Ingresá al panel</h1>}>
      <p className="hint">Si no tenés acceso o te olvidaste la clave, pedile una nueva a la administración de La Chiara.</p>
    </Login>
  );
  // Antes que nada redirige: cambiar de sector vuelve a montar la pantalla y vaciaría el formulario de clave.
  else if (misplaced) content = <Loading retry={() => {}} />;
  else if (session.mustChangePassword || changing) {
    content = <Password call={call} session={session} onDone={(s) => { setSession(s); setChanging(false); }} onCancel={() => setChanging(false)} />;
  } else {
    const store = session.stores.find((s) => s.id === storeId) ?? session.stores[0];
    content = area === "FRANQUICIA" && !store
      ? <p className="notice">Tu acceso todavía no tiene un local asignado. Pedíselo a la administración.</p>
      : (
        <Context value={{ session, store, call, setSession }}>
          {session.stores.length > 1 && (
            <div className="field store-switch">
              <label htmlFor="mi-local">Local</label>
              <select id="mi-local" value={store.id} onChange={(e) => setStoreId(e.target.value)}>
                {session.stores.map((s) => <option key={s.id} value={s.id}>{storeName(s)}</option>)}
              </select>
            </div>
          )}
          {children}
        </Context>
      );
  }

  const ready = session && !misplaced && !session.mustChangePassword;
  return (
    <>
      <header className="panel-header">
        <div className="wrap panel-top">
          <Link href="/" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG: no hay nada que optimizar */}
            <img src="/logo.svg" alt="La Chiara, ir al sitio" width={150} height={60} />
          </Link>
          {session && (
            <div className="panel-account">
              <span>{session.email}</span>
              {ready && !changing && <button type="button" className="link" onClick={() => setChanging(true)}>Cambiar clave</button>}
              <button type="button" className="link" onClick={logout}>Salir</button>
            </div>
          )}
        </div>
        {ready && (
          <nav className="wrap panel-tabs" aria-label="Panel">
            {tabs[area].map((t) => (
              <Link key={t.href} href={t.href} aria-current={!changing && pathname === t.href ? "page" : undefined} onClick={() => setChanging(false)}>{t.label}</Link>
            ))}
          </nav>
        )}
      </header>
      <main id="contenido" className="panel"><div className="wrap">
        {session && error && <p role="alert" className="error">{error}</p>}
        {content}
      </div></main>
    </>
  );
}
