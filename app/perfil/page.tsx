"use client"

import { Star, Gift, User, TrendingUp } from "lucide-react"

const MOCK_USER = {
  nombreUsuario: "María García",
  mail: "maria@email.com",
  pAcumulados: 1250,
}

const DESCUENTOS = [
  { puntos: 500, descuento: "10% off", descripcion: "En cualquier compra en heladería", canjeado: true },
  { puntos: 1000, descuento: "15% off", descripcion: "En menú cafetería completo", canjeado: true },
  { puntos: 2000, descuento: "20% off", descripcion: "En compras mayores a $5.000", canjeado: false },
  { puntos: 5000, descuento: "Pote 1 kg gratis", descripcion: "Un pote de 1 kg a elección", canjeado: false },
]

export default function PerfilPage() {
  const { nombreUsuario, mail, pAcumulados } = MOCK_USER

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white border border-pink-100 rounded-2xl p-6 flex items-center gap-4 mb-8">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0"
          style={{ background: "var(--pink)" }}
        >
          {nombreUsuario.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <p className="font-bold text-gray-800">{nombreUsuario}</p>
          <p className="text-sm text-gray-400">{mail}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
        <div className="bg-pink-50 rounded-xl p-5 col-span-2 sm:col-span-1">
          <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
            <Star size={12} style={{ color: "var(--pink)" }} /> Puntos acumulados
          </p>
          <p className="text-3xl font-black" style={{ color: "var(--pink)" }}>{pAcumulados.toLocaleString("es-AR")}</p>
          <p className="text-xs text-gray-400 mt-1">pts</p>
        </div>
        <div className="bg-white border border-pink-100 rounded-xl p-5">
          <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
            <Gift size={12} style={{ color: "var(--pink)" }} /> Descuentos disponibles
          </p>
          <p className="text-3xl font-black text-gray-700">2</p>
          <p className="text-xs text-gray-400 mt-1">para canjear</p>
        </div>
        <div className="bg-white border border-pink-100 rounded-xl p-5">
          <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
            <TrendingUp size={12} style={{ color: "var(--pink)" }} /> Próximo nivel
          </p>
          <p className="text-3xl font-black text-gray-700">750</p>
          <p className="text-xs text-gray-400 mt-1">pts para 20% off</p>
        </div>
      </div>

      <h2 className="text-base font-bold text-gray-700 mb-4">Tus descuentos</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {DESCUENTOS.map((d, i) => (
          <div
            key={i}
            className={`border rounded-xl p-5 flex items-start gap-4 transition-all ${
              pAcumulados >= d.puntos
                ? "bg-white border-pink-200"
                : "bg-gray-50 border-gray-100 opacity-60"
            }`}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
              style={pAcumulados >= d.puntos ? { background: "var(--pink-light)", color: "var(--pink)" } : { background: "#f3f4f6", color: "#9ca3af" }}
            >
              {d.canjeado ? "✓" : <Gift size={16} />}
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm" style={pAcumulados >= d.puntos ? { color: "var(--pink-dark)" } : { color: "#9ca3af" }}>
                {d.descuento}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{d.descripcion}</p>
              <p className="text-xs mt-1 font-semibold" style={{ color: "var(--pink)" }}>
                {d.puntos.toLocaleString("es-AR")} pts
              </p>
            </div>
            {pAcumulados >= d.puntos && !d.canjeado && (
              <button
                className="text-xs font-bold text-white px-3 py-1.5 rounded-full shrink-0"
                style={{ background: "var(--pink)" }}
              >
                Canjear
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
