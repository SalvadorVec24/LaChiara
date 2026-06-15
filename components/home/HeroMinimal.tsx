import Link from "next/link"

export default function HeroMinimal() {
  return (
    <div
      className="w-full relative overflow-hidden"
      style={{ background: "#FEF9F0" }}
    >
      {/* Líneas decorativas de fondo, estilo menú cafetería */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="0.8" fill="#E8136A" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Círculo grande decorativo arriba derecha */}
        <div
          className="absolute rounded-full"
          style={{
            width: "340px", height: "340px",
            top: "-120px", right: "-80px",
            background: "var(--pink)",
            opacity: 0.07,
          }}
        />
        {/* Círculo pequeño abajo izquierda */}
        <div
          className="absolute rounded-full"
          style={{
            width: "180px", height: "180px",
            bottom: "-60px", left: "-40px",
            background: "var(--pink)",
            opacity: 0.06,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 relative z-10">
        <div className="max-w-xl">
          {/* Eslogan */}
          <p
            className="text-xs font-bold tracking-[4px] uppercase mb-4"
            style={{ color: "var(--pink)" }}
          >
            La diferencia helada
          </p>

          {/* Logo tipo texto */}
          <h1
            className="font-black leading-none mb-4"
            style={{
              fontSize: "clamp(42px, 8vw, 80px)",
              color: "#1a0010",
              letterSpacing: "-1px",
              fontFamily: "Georgia, serif",
            }}
          >
            LA<br />
            <span style={{ color: "var(--pink)" }}>CHIARA</span>
            <span
              className="align-super"
              style={{ fontSize: "0.3em", color: "var(--pink)", marginLeft: "4px" }}
            >
              ®
            </span>
          </h1>

          {/* Separador */}
          <div
            className="w-16 h-0.5 mb-5"
            style={{ background: "var(--pink)" }}
          />

          <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-sm">
            Heladería artesanal desde 1985.
            Elaboramos cada sabor con ingredientes naturales
            y recetas propias.
          </p>

          <div className="flex gap-3 flex-wrap">
            <Link
              href="/menu/heladeria"
              className="text-sm font-bold px-6 py-3 rounded-full text-white transition-opacity hover:opacity-88"
              style={{ background: "var(--pink)" }}
            >
              Ver helados
            </Link>
            <Link
              href="/menu/cafeteria"
              className="text-sm font-bold px-6 py-3 rounded-full border-2 transition-all hover:bg-pink-50"
              style={{ borderColor: "var(--pink)", color: "var(--pink)" }}
            >
              Ver cafetería
            </Link>
          </div>
        </div>
      </div>

      {/* Banda inferior */}
      <div
        className="w-full h-1"
        style={{ background: "linear-gradient(90deg, var(--pink) 0%, #f472b6 50%, var(--pink) 100%)" }}
      />
    </div>
  )
}
