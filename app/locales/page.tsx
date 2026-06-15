import { MapPin, Phone } from "lucide-react"
import { FRANQUICIAS_MOCK } from "@/lib/mockData"

export default function LocalesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Nuestros locales</h1>
      <p className="text-sm text-gray-500 mb-10">Encontranos en todo el país.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FRANQUICIAS_MOCK.map((f) => (
          <div key={f.id} className="bg-white border border-pink-100 rounded-xl p-5 hover:border-pink-200 transition-colors">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--pink-light)" }}>
                <MapPin size={18} style={{ color: "var(--pink)" }} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{f.ciudad}</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{f.ubicacion}</p>
                {f.telefono && (
                  <p className="text-xs mt-2 flex items-center gap-1" style={{ color: "var(--pink)" }}>
                    <Phone size={11} />
                    {f.telefono}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
