"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Leaf, Wheat } from "lucide-react"
import {
  TAMANIOS_MOCK,
  SABORES_CREMA,
  SABORES_DULCE_LECHE,
  SABORES_CHOCOLATE,
  SABORES_AGUA,
  SABORES_ENVASADOS_DIET,
  SABORES_ENVASADOS_STACC,
} from "@/lib/mockData"
import { TamanioHelado, SaborDeHelado } from "@/types"

const CATEGORIAS = [
  { key: "crema", label: "Crema", sabores: SABORES_CREMA, color: "#fce7f3" },
  { key: "ddl", label: "Dulce de leche", sabores: SABORES_DULCE_LECHE, color: "#fef3c7" },
  { key: "chocolate", label: "Chocolate", sabores: SABORES_CHOCOLATE, color: "#fef9ee" },
  { key: "agua", label: "Agua / Sorbetes", sabores: SABORES_AGUA, color: "#ecfdf5" },
  { key: "diet", label: "Diet", sabores: SABORES_ENVASADOS_DIET, color: "#f0fdf4" },
  { key: "stacc", label: "Sin TACC", sabores: SABORES_ENVASADOS_STACC, color: "#eff6ff" },
]

export default function HeladeriaPage() {
  const [selectedSize, setSelectedSize] = useState<TamanioHelado | null>(null)
  const [categoriaActiva, setCategoriaActiva] = useState("crema")

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/menu" className="flex items-center gap-1 text-sm text-gray-400 hover:text-pink-500 mb-6 transition-colors">
        <ArrowLeft size={14} /> Volver al menú
      </Link>

      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Menú Heladería</h1>
      <p className="text-sm text-gray-500 mb-8">
        La diferencia helada — elegí tu tamaño y sabores.
      </p>

      {/* Tamaños y precios */}
      <section className="mb-10">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
          Elegí el tamaño
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {TAMANIOS_MOCK.map((t) => {
            const isActive = selectedSize?.nombre === t.nombre
            return (
              <button
                key={t.nombre}
                onClick={() => setSelectedSize(isActive ? null : t)}
                className="text-left p-4 rounded-xl border-2 transition-all hover:border-pink-300"
                style={
                  isActive
                    ? { borderColor: "var(--pink)", background: "var(--pink-light)" }
                    : { borderColor: "#fce7f3", background: "white" }
                }
              >
                <p className="text-sm font-bold" style={isActive ? { color: "var(--pink-dark)" } : { color: "#1a1a1a" }}>
                  {t.nombre}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{t.descripcion}</p>
                <p className="text-sm font-bold mt-2" style={{ color: "var(--pink)" }}>
                  ${t.precio?.toLocaleString("es-AR")}
                </p>
              </button>
            )
          })}
        </div>

        {selectedSize && (
          <div
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full"
            style={{ background: "var(--pink-light)", color: "var(--pink)" }}
          >
            ✓ {selectedSize.nombre} — elegí hasta {selectedSize.sabores} sabor{selectedSize.sabores > 1 ? "es" : ""}
          </div>
        )}
      </section>

      {/* Sabores por categoría */}
      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
          Nuestros sabores
        </p>

        {/* Tabs de categoría */}
        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategoriaActiva(cat.key)}
              className="text-xs px-4 py-2 rounded-full font-semibold transition-all border"
              style={
                categoriaActiva === cat.key
                  ? { background: "var(--pink)", color: "white", borderColor: "var(--pink)" }
                  : { background: "white", color: "#666", borderColor: "#fce7f3" }
              }
            >
              {cat.label}
              <span className="ml-1 opacity-60">({cat.sabores.length})</span>
            </button>
          ))}
        </div>

        {/* Grid de sabores */}
        {CATEGORIAS.filter((c) => c.key === categoriaActiva).map((cat) => (
          <div key={cat.key}>
            {(cat.key === "diet" || cat.key === "stacc") && (
              <div
                className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg mb-4 font-medium"
                style={
                  cat.key === "stacc"
                    ? { background: "#eff6ff", color: "#1d4ed8" }
                    : { background: "#f0fdf4", color: "#166534" }
                }
              >
                {cat.key === "stacc" ? <Wheat size={14} /> : <Leaf size={14} />}
                {cat.key === "stacc"
                  ? "Estos sabores son aptos celíacos — Sin TACC certificado"
                  : "Estos sabores no contienen azúcar agregada"}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {cat.sabores.map((s) => (
                <div
                  key={s.id}
                  className="bg-white border border-pink-100 rounded-xl p-4 hover:border-pink-300 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-full mb-3 border-2 border-white"
                    style={{ background: s.color, boxShadow: `0 0 0 2px ${s.color}40` }}
                  />
                  <p className="text-sm font-bold text-gray-800">{s.nombre}</p>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{s.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
