"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User } from "lucide-react"

const NAV_LINKS = [
  { href: "/menu",          label: "Menú" },
  { href: "/locales",       label: "Locales" },
  { href: "/pedidos",       label: "Pedidos" },
  { href: "/franquicias",   label: "Franquicias" },
  { href: "/trabaja",       label: "Trabajá con nosotros" },
  { href: "/quienes-somos", label: "Quiénes somos" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{ background: "#FEF9F0", borderColor: "#F0E6D3" }}
    >
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <span
            className="font-black tracking-widest text-sm px-3 py-1 rounded-lg text-white"
            style={{ background: "var(--pink)", fontFamily: "Georgia, serif", letterSpacing: "3px" }}
          >
            LA CHIARA
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {NAV_LINKS.map((l) => {
            const active = pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap"
                style={
                  active
                    ? { background: "var(--pink)", color: "white" }
                    : { color: "#555" }
                }
              >
                {l.label}
              </Link>
            )
          })}
        </div>

        {/* Login */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-full font-bold text-white"
            style={{ background: "var(--pink)" }}
          >
            <User size={13} />
            Mi cuenta
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: "var(--pink)" }}
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden border-t px-4 py-3 flex flex-col gap-1"
          style={{ background: "#FEF9F0", borderColor: "#F0E6D3" }}
        >
          {NAV_LINKS.map((l) => {
            const active = pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm px-3 py-2 rounded-lg font-semibold transition-colors"
                style={
                  active
                    ? { background: "var(--pink)", color: "white" }
                    : { color: "#555" }
                }
              >
                {l.label}
              </Link>
            )
          })}
          <div className="border-t pt-2 mt-1" style={{ borderColor: "#F0E6D3" }}>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 text-sm px-4 py-2 rounded-full font-bold text-white"
              style={{ background: "var(--pink)" }}
            >
              <User size={14} /> Mi cuenta
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
