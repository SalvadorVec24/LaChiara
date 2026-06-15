const HISTORIA = [
  {
    year: "1985",
    titulo: "El primer local",
    texto: "Todo empezó con una pequeña heladería en Viedma, una receta familiar y mucho amor por los helados artesanales. La señora Chiara Rossi abrió sus puertas en el centro de la ciudad.",
    emoji: "🍦",
  },
  {
    year: "1992",
    titulo: "La receta secreta",
    texto: "Desarrollamos nuestra fórmula propia de dulce de leche artesanal, que se convertiría en el sabor más vendido de todos los tiempos. Un secreto que guardamos hasta hoy.",
    emoji: "📜",
  },
  {
    year: "1998",
    titulo: "Primera expansión",
    texto: "Abrimos el segundo local en Bariloche. La demanda superó todas las expectativas y nos dimos cuenta de que el sueño podía crecer.",
    emoji: "🏪",
  },
  {
    year: "2005",
    titulo: "Premio nacional",
    texto: "Reconocidos como la mejor heladería artesanal de la Patagonia en el Certamen Nacional de Helados Artesanales. Un orgullo enorme.",
    emoji: "🏆",
  },
  {
    year: "2012",
    titulo: "La Chiara llega a Buenos Aires",
    texto: "Abrimos en Av. Corrientes. Los porteños adoptaron nuestros sabores con un entusiasmo que nos emocionó.",
    emoji: "🌆",
  },
  {
    year: "Hoy",
    titulo: "El sueño sigue creciendo",
    texto: "Más de 15 locales en todo el país, centenas de sabores desarrollados y miles de familias que eligen La Chiara cada día. El sueño de 1985 nunca para.",
    emoji: "🗺️",
  },
]

export default function QuienesSomosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Quiénes somos</h1>
      <p className="text-sm text-gray-500 mb-10">La historia detrás del gran sueño.</p>

      <div className="relative">
        <div className="absolute left-7 top-0 bottom-0 w-0.5" style={{ background: "var(--pink-mid)" }} />

        <div className="flex flex-col gap-8">
          {HISTORIA.map((h, i) => (
            <div key={i} className="flex gap-6 relative">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl shrink-0 border-2 border-white z-10"
                style={{ background: "var(--pink-light)", boxShadow: `0 0 0 3px var(--pink-mid)` }}
              >
                {h.emoji}
              </div>
              <div className="bg-white border border-pink-100 rounded-xl p-5 flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-black" style={{ color: "var(--pink)" }}>{h.year}</span>
                  <span className="text-sm font-bold text-gray-700">— {h.titulo}</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{h.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
