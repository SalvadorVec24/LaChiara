"use client"

import { useState } from "react"
import { MapPin, Send } from "lucide-react"
import { FRANQUICIAS_MOCK } from "@/lib/mockData"
import { ConsultaFranquicia } from "@/types"

const EMPTY: ConsultaFranquicia = { nombre: "", apellido: "", localidad: "", mail: "", mensaje: "" }

export default function FranquiciasPage() {
  const [form, setForm] = useState<ConsultaFranquicia>(EMPTY)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: conectar con POST /api/franquicias/consulta
    setSent(true)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Franquicias</h1>
      <p className="text-sm text-gray-500 mb-8">Nuestros locales en el mapa y cómo abrir el tuyo.</p>

      {/* Mapa placeholder — reemplazar con Google Maps embed cuando el admin cargue las franquicias */}
      <div
        className="w-full rounded-2xl mb-10 flex items-center justify-center relative overflow-hidden"
        style={{ height: "280px", background: "#f0ece8", border: "1px solid #e0d8d0" }}
      >
        {FRANQUICIAS_MOCK.map((f, i) => (
          <div
            key={f.id}
            className="absolute flex flex-col items-center"
            style={{ left: `${15 + i * 13}%`, top: `${25 + (i % 3) * 22}%` }}
          >
            <div
              className="w-4 h-4 rounded-full border-2 border-white"
              style={{ background: "var(--pink)" }}
            />
            <span className="text-xs font-semibold mt-1 whitespace-nowrap" style={{ color: "var(--pink-dark)" }}>
              {f.ciudad}
            </span>
          </div>
        ))}
        <span className="absolute bottom-3 right-4 text-xs text-gray-400">Mapa — Google Maps (próximamente)</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-base font-bold mb-4 text-gray-700">Nuestras franquicias</h2>
          <div className="flex flex-col gap-3">
            {FRANQUICIAS_MOCK.map((f) => (
              <div key={f.id} className="bg-white border border-pink-100 rounded-xl p-4 flex items-center gap-3">
                <MapPin size={16} style={{ color: "var(--pink)" }} className="shrink-0" />
                <div>
                  <p className="text-sm font-bold text-gray-800">{f.ciudad}</p>
                  <p className="text-xs text-gray-400">{f.ubicacion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold mb-4 text-gray-700">¿Querés abrir tu propia franquicia?</h2>

          {sent ? (
            <div className="bg-pink-50 border border-pink-200 rounded-xl p-6 text-center">
              <p className="text-2xl mb-2">🎉</p>
              <p className="font-bold text-pink-700">¡Consulta enviada!</p>
              <p className="text-sm text-gray-500 mt-1">Nos ponemos en contacto a la brevedad.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-pink-100 rounded-xl p-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">Nombre</label>
                  <input
                    required
                    className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">Apellido</label>
                  <input
                    required
                    className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400"
                    value={form.apellido}
                    onChange={(e) => setForm({ ...form, apellido: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Localidad / Ciudad</label>
                <input
                  required
                  placeholder="¿Dónde querés abrir?"
                  className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400"
                  value={form.localidad}
                  onChange={(e) => setForm({ ...form, localidad: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Email</label>
                <input
                  required type="email"
                  className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400"
                  value={form.mail}
                  onChange={(e) => setForm({ ...form, mail: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Mensaje</label>
                <textarea
                  required rows={3}
                  placeholder="Contanos sobre tu proyecto..."
                  className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 resize-none"
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 text-sm font-bold text-white py-2.5 rounded-full transition-opacity hover:opacity-88"
                style={{ background: "var(--pink)" }}
              >
                <Send size={14} /> Enviar consulta
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
