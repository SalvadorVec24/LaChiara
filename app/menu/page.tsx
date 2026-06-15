import Link from "next/link"
import { IceCream, Coffee } from "lucide-react"

export default function MenuPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2" style={{ color: "var(--pink)" }}>Nuestro menú</h1>
      <p className="text-gray-500 text-sm mb-10">Heladería y cafetería artesanal La Chiara</p>

      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          href="/menu/heladeria"
          className="bg-white border border-pink-100 rounded-2xl p-8 flex flex-col items-center text-center hover:border-pink-300 transition-colors group"
        >
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--pink-light)" }}>
            <IceCream size={32} style={{ color: "var(--pink)" }} />
          </div>
          <h2 className="text-lg font-bold mb-2 group-hover:text-pink-600 transition-colors">Menú Heladería</h2>
          <p className="text-sm text-gray-500">Elegí tu tamaño y descubrí todos nuestros sabores artesanales</p>
        </Link>

        <Link
          href="/menu/cafeteria"
          className="bg-white border border-pink-100 rounded-2xl p-8 flex flex-col items-center text-center hover:border-pink-300 transition-colors group"
        >
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--pink-light)" }}>
            <Coffee size={32} style={{ color: "var(--pink)" }} />
          </div>
          <h2 className="text-lg font-bold mb-2 group-hover:text-pink-600 transition-colors">Menú Cafetería</h2>
          <p className="text-sm text-gray-500">Cafés, medialunas, promos y mucho más para acompañar tu helado</p>
        </Link>
      </div>
    </div>
  )
}
