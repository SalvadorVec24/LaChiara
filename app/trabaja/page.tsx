"use client"

import { useState, useRef } from "react"
import { Upload, Send, File } from "lucide-react"

export default function TrabajaPage() {
  const [form, setForm] = useState({ nombre: "", apellido: "", mail: "", mensaje: "" })
  const [archivo, setArchivo] = useState<File | null>(null)
  const [sent, setSent] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: conectar con POST /api/trabajo/postulacion (multipart/form-data)
    setSent(true)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Trabajá con nosotros</h1>
      <p className="text-sm text-gray-500 mb-8">Sumáte al equipo La Chiara. Buscamos personas apasionadas por el helado artesanal.</p>

      {sent ? (
        <div className="bg-pink-50 border border-pink-200 rounded-2xl p-10 text-center">
          <p className="text-4xl mb-3">🍦</p>
          <p className="font-bold text-lg text-pink-700">¡Postulación enviada!</p>
          <p className="text-sm text-gray-500 mt-2">Revisamos tu CV y te contactamos si hay una oportunidad.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-pink-100 rounded-2xl p-7 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Nombre</label>
              <input
                required
                className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 transition-colors"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Apellido</label>
              <input
                required
                className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 transition-colors"
                value={form.apellido}
                onChange={(e) => setForm({ ...form, apellido: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Email</label>
            <input
              required type="email"
              className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 transition-colors"
              value={form.mail}
              onChange={(e) => setForm({ ...form, mail: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Mensaje</label>
            <textarea
              required rows={4}
              placeholder="Contanos sobre vos, qué área te interesa y por qué querés trabajar en La Chiara..."
              className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 transition-colors resize-none"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">CV / Archivo (PDF, DOC)</label>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
            />
            {archivo ? (
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                style={{ background: "var(--pink-light)", borderColor: "var(--pink-mid)" }}
              >
                <File size={18} style={{ color: "var(--pink)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--pink-dark)" }}>{archivo.name}</span>
                <button
                  type="button"
                  onClick={() => setArchivo(null)}
                  className="ml-auto text-xs text-gray-400 hover:text-red-400"
                >
                  Quitar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full border-2 border-dashed border-pink-200 rounded-xl py-6 flex flex-col items-center gap-2 text-gray-400 hover:border-pink-400 transition-colors"
              >
                <Upload size={22} style={{ color: "var(--pink)" }} />
                <span className="text-sm">Arrastrá tu CV o hacé click para subir</span>
                <span className="text-xs text-gray-300">PDF, DOC, DOCX — máx. 5 MB</span>
              </button>
            )}
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 text-sm font-bold text-white py-3 rounded-full transition-opacity hover:opacity-88"
            style={{ background: "var(--pink)" }}
          >
            <Send size={14} /> Enviar postulación
          </button>
        </form>
      )}
    </div>
  )
}
