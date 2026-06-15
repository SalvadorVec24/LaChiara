import Link from "next/link"
import { ArrowLeft, Coffee, Leaf, ShoppingBag, Star, Gift } from "lucide-react"
import {
  CAFES_MOCK,
  ESPECIALES_MOCK,
  SIN_CAFE_MOCK,
  PARA_LLEVAR_MOCK,
  PARA_ACOMPANAR_MOCK,
  PROMOS_CAFETERIA_MOCK,
  COPAS_HELADAS_MOCK,
  POSTRES_HELADOS_MOCK,
  ESPECIALES_HELADOS_MOCK,
} from "@/lib/mockData"

function PrecioTag({ label }: { label: string }) {
  return (
    <span
      className="text-xs px-2.5 py-0.5 rounded-full font-semibold border"
      style={{ borderColor: "#fce7f3", color: "var(--pink)", background: "var(--pink-light)" }}
    >
      {label}
    </span>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 mt-8 flex items-center gap-2">
      <span className="flex-1 h-px" style={{ background: "#fce7f3" }} />
      {children}
      <span className="flex-1 h-px" style={{ background: "#fce7f3" }} />
    </p>
  )
}

export default function CafeteriaPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/menu" className="flex items-center gap-1 text-sm text-gray-400 hover:text-pink-500 mb-6 transition-colors">
        <ArrowLeft size={14} /> Volver al menú
      </Link>

      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Cafetería La Chiara</h1>
          <p className="text-sm text-gray-500">Los precios son consultables en tu local más cercano.</p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
          Precios sin cargo — consultar en local
        </span>
      </div>

      {/* PROMOS */}
      <div className="grid sm:grid-cols-2 gap-3 mb-2">
        {PROMOS_CAFETERIA_MOCK.map((p, i) => (
          <div
            key={p.id}
            className="rounded-xl p-4 flex items-start gap-3 border"
            style={{ background: "var(--pink-light)", borderColor: "var(--pink-mid)" }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
              style={{ background: "var(--pink)" }}
            >
              {i + 1}
            </div>
            <div>
              <p className="text-xs font-bold" style={{ color: "var(--pink-dark)" }}>{p.nombre}</p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{p.descripcion}</p>
            </div>
            <span className="ml-auto text-xs font-bold shrink-0" style={{ color: "var(--pink)" }}>$ —</span>
          </div>
        ))}
      </div>

      <SectionTitle>Cafés</SectionTitle>
      <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_80px_80px_80px] text-xs font-bold text-gray-400 uppercase tracking-wider px-5 py-3 border-b border-pink-50">
          <span>Producto</span>
          <span className="text-center">Chico</span>
          <span className="text-center">Mediano</span>
          <span className="text-center">Grande</span>
          <span className="text-center">XXL</span>
        </div>
        {CAFES_MOCK.map((c, i) => (
          <div
            key={c.id}
            className="grid grid-cols-[1fr_80px_80px_80px_80px] px-5 py-3 text-sm items-center border-b border-pink-50 last:border-0"
            style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
          >
            <span className="font-medium text-gray-800">{c.nombre}</span>
            {["Chico", "Mediano", "Grande", "XXL"].map((t) => (
              <span key={t} className="text-center text-xs text-gray-300">$ —</span>
            ))}
          </div>
        ))}
      </div>

      <SectionTitle>Especiales</SectionTitle>
      <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[1fr_100px_100px] text-xs font-bold text-gray-400 uppercase tracking-wider px-5 py-3 border-b border-pink-50">
          <span>Producto</span>
          <span className="text-center">Chico</span>
          <span className="text-center">Grande</span>
        </div>
        {ESPECIALES_MOCK.map((c, i) => (
          <div
            key={c.id}
            className="grid grid-cols-[1fr_100px_100px] px-5 py-3 text-sm items-center border-b border-pink-50 last:border-0"
            style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
          >
            <span className="font-medium text-gray-800">{c.nombre}</span>
            <span className="text-center text-xs text-gray-300">$ —</span>
            <span className="text-center text-xs text-gray-300">$ —</span>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mt-2">
        {/* Sin café */}
        <div>
          <SectionTitle>Sin café</SectionTitle>
          <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden">
            {SIN_CAFE_MOCK.map((c, i) => (
              <div
                key={c.id}
                className="flex items-center justify-between px-5 py-3 text-sm border-b border-pink-50 last:border-0"
                style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
              >
                <span className="font-medium text-gray-800">{c.nombre}</span>
                <span className="text-xs text-gray-300">$ —</span>
              </div>
            ))}
          </div>
        </div>

        {/* Para llevar + Para acompañar */}
        <div>
          <SectionTitle>Para llevar</SectionTitle>
          <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden mb-6">
            {PARA_LLEVAR_MOCK.map((c, i) => (
              <div
                key={c.id}
                className="flex items-center justify-between px-5 py-3 text-sm border-b border-pink-50 last:border-0"
                style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
              >
                <span className="font-medium text-gray-800">{c.nombre}</span>
                <span className="text-xs text-gray-300">$ —</span>
              </div>
            ))}
          </div>

          <SectionTitle>Para acompañar</SectionTitle>
          <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden">
            {PARA_ACOMPANAR_MOCK.map((c, i) => (
              <div
                key={c.id}
                className="flex items-center justify-between px-5 py-3 text-sm border-b border-pink-50 last:border-0"
                style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
              >
                <span className="font-medium text-gray-800">{c.nombre}</span>
                <span className="text-xs text-gray-300">$ —</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* POSTRES / COPAS */}
      <SectionTitle>Copas heladas</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3">
        {COPAS_HELADAS_MOCK.map((c) => (
          <div key={c.id} className="bg-white border border-pink-100 rounded-xl p-5 hover:border-pink-200 transition-colors">
            <div className="flex items-start gap-3">
              <span className="text-2xl shrink-0">{c.emoji}</span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-gray-800">{c.nombre}</p>
                  <span className="text-xs text-gray-300 shrink-0">$ —</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed italic">{c.descripcion}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Postres helados</SectionTitle>
      <div className="bg-white border border-pink-100 rounded-2xl overflow-hidden">
        {POSTRES_HELADOS_MOCK.map((p, i) => (
          <div
            key={p.id}
            className="px-5 py-4 border-b border-pink-50 last:border-0"
            style={{ background: i % 2 === 0 ? "white" : "#fffbfd" }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-gray-800">{p.nombre}</p>
                <p className="text-xs text-gray-400 mt-0.5">{p.descripcion}</p>
              </div>
              <span className="text-xs text-gray-300 shrink-0">$ —</span>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Especiales helados</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3 pb-8">
        {ESPECIALES_HELADOS_MOCK.map((e) => (
          <div
            key={e.id}
            className="rounded-xl p-5 border"
            style={{ background: e.color, borderColor: e.textColor + "30" }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-sm font-bold" style={{ color: e.textColor }}>{e.nombre}</p>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: e.textColor + "15", color: e.textColor }}
              >
                {e.badge}
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{e.descripcion}</p>
            <p className="text-xs mt-2 text-gray-300 font-medium">$ —</p>
          </div>
        ))}
      </div>
    </div>
  )
}
