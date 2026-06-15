"use client"

import { useState } from "react"
import { Users, Star, IceCream, Store, MapPin, Plus } from "lucide-react"
import { FRANQUICIAS_MOCK, TODOS_SABORES } from "@/lib/mockData"

const USUARIOS_MOCK = [
  { id: 1, nombreUsuario: "María García", mail: "maria@email.com", pAcumulados: 1250 },
  { id: 2, nombreUsuario: "Juan Pérez", mail: "juan@email.com", pAcumulados: 320 },
  { id: 3, nombreUsuario: "Ana López", mail: "ana@email.com", pAcumulados: 4800 },
]

type Tab = "usuarios" | "sabores" | "franquicias" | "productos"

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("usuarios")
  const [puntosInput, setPuntosInput] = useState<Record<number, string>>({})

  const TABS = [
    { key: "usuarios" as Tab, label: "Usuarios", icon: Users },
    { key: "sabores" as Tab, label: "Sabores", icon: IceCream },
    { key: "franquicias" as Tab, label: "Franquicias", icon: MapPin },
    { key: "productos" as Tab, label: "Productos", icon: Store },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--pink)" }}>Panel de administración</h1>
          <p className="text-sm text-gray-400 mt-0.5">Gestión de La Chiara</p>
        </div>
        <div
          className="px-3 py-1 rounded-lg text-white font-black text-xs tracking-widest"
          style={{ background: "var(--pink-dark)" }}
        >
          ADMIN
        </div>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {TABS.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full font-semibold transition-all"
              style={
                tab === t.key
                  ? { background: "var(--pink)", color: "white" }
                  : { background: "white", color: "#666", border: "1px solid #fce7f3" }
              }
            >
              <Icon size={14} />
              {t.label}
            </button>
          )
        })}
      </div>

      {tab === "usuarios" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-gray-600">Gestión de usuarios y puntos</p>
          </div>
          <div className="bg-white border border-pink-100 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-pink-50 text-xs text-gray-400 uppercase tracking-wider">
                  <th className="text-left p-4 font-semibold">Usuario</th>
                  <th className="text-left p-4 font-semibold">Email</th>
                  <th className="text-right p-4 font-semibold">Puntos</th>
                  <th className="text-right p-4 font-semibold">Otorgar puntos</th>
                </tr>
              </thead>
              <tbody>
                {USUARIOS_MOCK.map((u) => (
                  <tr key={u.id} className="border-b border-pink-50 last:border-0">
                    <td className="p-4 font-semibold text-gray-800">{u.nombreUsuario}</td>
                    <td className="p-4 text-gray-400 text-xs">{u.mail}</td>
                    <td className="p-4 text-right">
                      <span className="font-black" style={{ color: "var(--pink)" }}>
                        {u.pAcumulados.toLocaleString("es-AR")}
                      </span>
                      <span className="text-xs text-gray-300 ml-1">pts</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 justify-end">
                        <input
                          type="number"
                          min="1"
                          placeholder="pts"
                          className="w-20 border border-pink-100 rounded-lg px-2 py-1 text-xs text-right outline-none focus:border-pink-400"
                          value={puntosInput[u.id] ?? ""}
                          onChange={(e) => setPuntosInput({ ...puntosInput, [u.id]: e.target.value })}
                        />
                        <button
                          className="flex items-center gap-1 text-xs font-bold text-white px-3 py-1.5 rounded-full"
                          style={{ background: "var(--pink)" }}
                          onClick={() => {
                            // TODO: PUT /api/admin/usuarios/{id}/puntos
                            setPuntosInput({ ...puntosInput, [u.id]: "" })
                          }}
                        >
                          <Star size={11} /> Dar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "sabores" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-gray-600">Sabores de helado</p>
            <button
              className="flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 rounded-full"
              style={{ background: "var(--pink)" }}
            >
              <Plus size={13} /> Nuevo sabor
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TODOS_SABORES.map((s: { id: number; nombre: string; descripcion: string; color: string }) => (
              <div key={s.id} className="bg-white border border-pink-100 rounded-xl p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full shrink-0 border-2 border-white" style={{ background: s.color, boxShadow: `0 0 0 2px ${s.color}50` }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800">{s.nombre}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed truncate">{s.descripcion}</p>
                </div>
                <button className="text-xs text-pink-400 hover:text-pink-600 shrink-0">Editar</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "franquicias" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-gray-600">Franquicias en el mapa</p>
            <button
              className="flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 rounded-full"
              style={{ background: "var(--pink)" }}
            >
              <Plus size={13} /> Nueva franquicia
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {FRANQUICIAS_MOCK.map((f) => (
              <div key={f.id} className="bg-white border border-pink-100 rounded-xl p-4 flex items-center gap-4">
                <MapPin size={16} style={{ color: "var(--pink)" }} />
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800">{f.ciudad}</p>
                  <p className="text-xs text-gray-400">{f.ubicacion} · {f.telefono}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${f.tienePedidosYa ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"}`}>
                  {f.tienePedidosYa ? "PedidosYa" : "Sin delivery"}
                </span>
                <button className="text-xs text-pink-400 hover:text-pink-600">Editar</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "productos" && (
        <div className="bg-white border border-pink-100 rounded-xl p-8 text-center text-gray-400">
          <Store size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">Gestión de productos del menú</p>
          <p className="text-xs mt-1">Próximamente conectado con el backend</p>
        </div>
      )}
    </div>
  )
}
