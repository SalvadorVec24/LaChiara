"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, LogIn } from "lucide-react"

export default function LoginPage() {
  const [mail, setMail] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [mode, setMode] = useState<"login" | "register">("login")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: POST /api/auth/login o /api/auth/register
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div
            className="inline-block px-4 py-2 rounded-xl text-white font-black text-base tracking-widest mb-3"
            style={{ background: "var(--pink)" }}
          >
            LA CHIARA
          </div>
          <p className="text-sm text-gray-500">
            {mode === "login" ? "Accedé a tus puntos y descuentos" : "Creá tu cuenta y acumulá puntos"}
          </p>
        </div>

        <div className="bg-white border border-pink-100 rounded-2xl p-7">
          <div className="flex rounded-lg overflow-hidden border border-pink-100 mb-6">
            <button
              onClick={() => setMode("login")}
              className="flex-1 py-2 text-sm font-semibold transition-colors"
              style={mode === "login" ? { background: "var(--pink)", color: "white" } : { color: "#888" }}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setMode("register")}
              className="flex-1 py-2 text-sm font-semibold transition-colors"
              style={mode === "register" ? { background: "var(--pink)", color: "white" } : { color: "#888" }}
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "register" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">Nombre</label>
                  <input required className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">Apellido</label>
                  <input required className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400" />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Email</label>
              <input
                required type="email"
                className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Contraseña</label>
              <div className="relative">
                <input
                  required
                  type={showPass ? "text" : "password"}
                  className="w-full border border-pink-100 rounded-lg px-3 py-2 text-sm outline-none focus:border-pink-400 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 text-sm font-bold text-white py-2.5 rounded-full mt-1 transition-opacity hover:opacity-88"
              style={{ background: "var(--pink)" }}
            >
              <LogIn size={14} />
              {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
            </button>
          </form>

          <div className="border-t border-pink-50 mt-6 pt-5">
            <p className="text-xs text-gray-400 mb-2">¿Sos administrador?</p>
            <Link
              href="/admin"
              className="flex items-center justify-center gap-2 text-sm font-bold text-white py-2.5 rounded-full transition-opacity hover:opacity-88"
              style={{ background: "var(--pink-dark)" }}
            >
              <LogIn size={14} /> Acceso admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
