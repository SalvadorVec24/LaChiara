"use client"

import { useState, useEffect } from "react"

const PROMOS = [
  {
    id: 1,
    badge: "🎉 PROMO",
    titulo: "Llevando 2 kg",
    subtitulo: "El 2do te queda al",
    descuento: "50%",
    sufijo: "DTO.*",
    descripcion: "En potes de 1 kg. Válido en todos nuestros locales.",
    color1: "#E8136A",
    color2: "#C0115E",
    accentColor: "#fff",
    textoDark: false,
  },
  {
    id: 2,
    badge: "🎉 PROMO",
    titulo: "Llevando 2 unidades",
    subtitulo: "El 2do te queda al",
    descuento: "25%",
    sufijo: "DTO.",
    descripcion: "En cualquier tamaño. Combiná los sabores que quieras.",
    color1: "#7c3aed",
    color2: "#6d28d9",
    accentColor: "#fff",
    textoDark: false,
  },
]

export default function PromoBanner() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setActive((prev) => (prev + 1) % PROMOS.length)
        setAnimating(false)
      }, 300)
    }, 4500)
    return () => clearInterval(interval)
  }, [])

  const promo = PROMOS[active]

  return (
    <div
      className="w-full relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${promo.color1} 0%, ${promo.color2} 100%)`,
        transition: "background 0.6s ease",
      }}
    >
      {/* Burbujas decorativas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              background: "white",
              left: `${-10 + i * 18}%`,
              top: `${-20 + (i % 3) * 40}%`,
            }}
          />
        ))}
      </div>

      <div
        className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(-8px)" : "translateY(0)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        {/* Texto principal */}
        <div className="flex items-center gap-5">
          {/* Círculo de descuento */}
          <div
            className="shrink-0 w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 border-white/40"
            style={{ background: "rgba(0,0,0,0.25)" }}
          >
            <span className="text-white font-black text-2xl leading-none">{promo.descuento}</span>
            <span className="text-white/80 text-xs font-bold leading-tight text-center">{promo.sufijo}</span>
          </div>

          <div>
            <span
              className="text-xs font-bold tracking-widest uppercase px-2 py-0.5 rounded-full mb-1 inline-block"
              style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
            >
              {promo.badge}
            </span>
            <h2 className="text-xl font-black text-white leading-tight">
              {promo.titulo}
            </h2>
            <p className="text-white/85 text-sm mt-0.5">
              {promo.subtitulo}{" "}
              <strong className="text-white">{promo.descuento} {promo.sufijo}</strong>
            </p>
            <p className="text-white/70 text-xs mt-1">{promo.descripcion}</p>
          </div>
        </div>

        {/* Helados decorativos + botón */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-5xl select-none hidden sm:block">
            🍦🍦
          </div>
          <a
            href="/menu/heladeria"
            className="text-sm font-bold px-5 py-2.5 rounded-full transition-all hover:scale-105"
            style={{ background: "white", color: promo.color1 }}
          >
            Ver menú →
          </a>
        </div>
      </div>

      {/* Dots indicadores */}
      <div className="flex justify-center gap-2 pb-3 relative z-10">
        {PROMOS.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setAnimating(true)
              setTimeout(() => { setActive(i); setAnimating(false) }, 200)
            }}
            className="rounded-full transition-all"
            style={{
              width: active === i ? "20px" : "8px",
              height: "8px",
              background: active === i ? "white" : "rgba(255,255,255,0.4)",
            }}
            aria-label={`Promoción ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
