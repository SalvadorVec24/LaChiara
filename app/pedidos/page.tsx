import { Phone, ExternalLink, MapPin } from "lucide-react"
import { FRANQUICIAS_MOCK } from "@/lib/mockData"

export default function PedidosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--pink)" }}>Hacer un pedido</h1>
      <p className="text-sm text-gray-500 mb-10">
        Elegí tu local más cercano y pedí por teléfono, WhatsApp o PedidosYa.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FRANQUICIAS_MOCK.map((f) => (
          <div key={f.id} className="bg-white border border-pink-100 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={14} style={{ color: "var(--pink)" }} />
              <p className="text-sm font-bold text-gray-800">{f.ciudad}</p>
            </div>
            <p className="text-xs text-gray-400 mb-4 ml-5">{f.ubicacion}</p>

            <div className="flex flex-col gap-2">
              {f.telefono && (
                <a
                  href={`tel:${f.telefono.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 text-xs font-bold text-white py-2 rounded-full transition-opacity hover:opacity-88"
                  style={{ background: "var(--pink)" }}
                >
                  <Phone size={13} /> Llamar
                </a>
              )}
              {f.tienePedidosYa && f.linkPedidosYa ? (
                <a
                  href={f.linkPedidosYa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-xs font-bold py-2 rounded-full border-2 transition-all hover:opacity-80"
                  style={{ color: "#E63232", borderColor: "#E63232" }}
                >
                  <ExternalLink size={13} /> PedidosYa
                </a>
              ) : (
                <a
                  href={`https://wa.me/${f.telefono?.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-xs font-bold py-2 rounded-full border-2 transition-all hover:bg-green-50"
                  style={{ color: "#16a34a", borderColor: "#16a34a" }}
                >
                  <Phone size={13} /> WhatsApp
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
