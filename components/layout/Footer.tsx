import Link from "next/link"
import { MapPin, Mail, AtSign, Users } from "lucide-react"

export default function Footer() {
  return (
    <footer
      className="mt-16 border-t"
      style={{ background: "#1a0010", borderColor: "#3a0020" }}
    >
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Marca */}
        <div>
          <span
            className="inline-block font-black tracking-widest text-sm px-3 py-1.5 rounded-lg text-white mb-4"
            style={{ background: "var(--pink)", fontFamily: "Georgia, serif", letterSpacing: "3px" }}
          >
            LA CHIARA
          </span>
          <p className="text-xs text-gray-400 leading-relaxed">
            La diferencia helada. Heladería artesanal
            desde 1985 en toda la Argentina.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="https://instagram.com/lachiara.lg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-pink-400 transition-colors flex items-center gap-1"
            >
              <AtSign size={14} /> Instagram
            </a>
          </div>
        </div>

        {/* Navegación */}
        <div>
          <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Menú</p>
          <div className="flex flex-col gap-2">
            {[
              { href: "/menu/heladeria", label: "Menú heladería" },
              { href: "/menu/cafeteria", label: "Menú cafetería" },
              { href: "/pedidos",        label: "Hacer un pedido" },
              { href: "/locales",        label: "Nuestros locales" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-gray-400 hover:text-pink-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Empresa */}
        <div>
          <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">La empresa</p>
          <div className="flex flex-col gap-2">
            {[
              { href: "/quienes-somos", label: "Quiénes somos" },
              { href: "/franquicias",   label: "Franquicias" },
              { href: "/trabaja",       label: "Trabajá con nosotros" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-gray-400 hover:text-pink-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contacto */}
        <div>
          <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Contacto</p>
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 flex items-center gap-1.5">
              <Mail size={12} style={{ color: "var(--pink)" }} />
              info@lachiara.com.ar
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1.5">
              <MapPin size={12} style={{ color: "var(--pink)" }} />
              Viedma, Río Negro, Argentina
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1.5">
              <AtSign size={12} style={{ color: "var(--pink)" }} />
              @lachiara.lg
            </span>
          </div>
        </div>
      </div>

      <div
        className="border-t py-4 text-center"
        style={{ borderColor: "#3a0020" }}
      >
        <p className="text-xs text-gray-600">
          © 2025 La Chiara — La diferencia helada. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
