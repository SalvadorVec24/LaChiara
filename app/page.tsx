import HeroMinimal from "@/components/home/HeroMinimal"
import PromoBanner from "@/components/home/PromoBanner"
import Link from "next/link"
import { MapPin, Briefcase, Store, Users, ShoppingBag, IceCream } from "lucide-react"
import { FRANQUICIAS_MOCK } from "@/lib/mockData"

const SECTIONS = [
  { href: "/menu/heladeria", icon: IceCream,    label: "Menú heladería",        desc: "Tamaños y sabores artesanales" },
  { href: "/menu/cafeteria", icon: Store,       label: "Menú cafetería",        desc: "Cafés, medialunas y promos" },
  { href: "/pedidos",        icon: ShoppingBag, label: "Hacer un pedido",       desc: "Por teléfono o PedidosYa" },
  { href: "/franquicias",    icon: MapPin,      label: "Franquicias",           desc: "Locales en todo el país" },
  { href: "/trabaja",        icon: Briefcase,   label: "Trabajá con nosotros",  desc: "Sumáte al equipo" },
  { href: "/quienes-somos",  icon: Users,       label: "Quiénes somos",         desc: "Nuestra historia desde 1985" },
]

export default function HomePage() {
  return (
    <>
      {/* 1 — Promos */}
      <PromoBanner />

      {/* 2 — Hero minimalista */}
      <HeroMinimal />

      {/* 3 — Locales */}
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-2">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          Presentes en todo el país
        </p>
        <div className="flex flex-wrap gap-2">
          {FRANQUICIAS_MOCK.map((f) => (
            <Link
              key={f.id}
              href="/locales"
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-medium transition-opacity hover:opacity-75"
              style={{ background: "var(--pink-light)", color: "var(--pink)" }}
            >
              <MapPin size={11} />
              {f.ciudad}
            </Link>
          ))}
        </div>
      </section>

      {/* 4 — Grid de secciones */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {SECTIONS.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.label}
                href={s.href}
                className="bg-white border border-pink-100 rounded-2xl p-5 flex flex-col gap-3 hover:border-pink-300 transition-colors group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--pink-light)" }}
                >
                  <Icon size={20} style={{ color: "var(--pink)" }} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
                    {s.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{s.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
