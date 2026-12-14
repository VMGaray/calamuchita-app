"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { useHolidaySeason } from "@/lib/hooks/useHolidaySeason"
import SantaFlyby from "@/components/holiday/SantaFlyby"
import { HOLIDAY_GREETING_KEY } from "@/lib/holiday"

/**
 * Decoración de fiestas (Papá Noel en trineo + saludo). Se monta en el layout raíz y se
 * enciende/apaga sola según isHolidaySeason(). Fuera de temporada no
 * renderiza nada; en el servidor tampoco (sin riesgo de hidratación).
 */
export default function HolidayDecor() {
  const active = useHolidaySeason()
  if (!active) return null
  return (
    <>
      <SantaFlyby />
      <HolidayGreeting />
    </>
  )
}

function alreadyShown(key: string): boolean {
  try { return sessionStorage.getItem(key) === "1" } catch { return false }
}

function markShown(key: string) {
  try { sessionStorage.setItem(key, "1") } catch {}
}

/* ── Saludo ─────────────────────────────────────────────────────────── */

const GREETING_SHOW_AT = 6200  // ms tras cargar: aparece cuando el trineo ya pasó
const GREETING_HIDE_AT = 13200 // se oculta solo (~7 s visible)
const GREETING_EXIT_MS = 350

function HolidayGreeting() {
  const [phase, setPhase] = useState<"pending" | "in" | "out" | "done">(() =>
    alreadyShown(HOLIDAY_GREETING_KEY) ? "done" : "pending"
  )
  const started = phase !== "done"

  useEffect(() => {
    if (!started) return
    markShown(HOLIDAY_GREETING_KEY)
    const t1 = setTimeout(() => setPhase(p => (p === "pending" ? "in" : p)), GREETING_SHOW_AT)
    const t2 = setTimeout(() => setPhase(p => (p === "in" ? "out" : p)), GREETING_HIDE_AT)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [started])

  useEffect(() => {
    if (phase !== "out") return
    const t = setTimeout(() => setPhase("done"), GREETING_EXIT_MS)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === "done") return null
  const visible = phase === "in"

  return (
    // Contenedor que no captura toques: solo la tarjeta es interactiva.
    <div
      className="fixed inset-x-0 flex justify-center px-4"
      style={{
        top: "calc(env(safe-area-inset-top, 0px) + 72px)",
        zIndex: 160,
        pointerEvents: "none",
      }}
    >
      <div
        role="status"
        className="flex items-center gap-3 pl-4 pr-2 py-2.5 rounded-2xl max-w-sm transition-all duration-300 ease-out motion-reduce:transition-none"
        style={{
          background: "rgba(245,242,235,0.97)",
          border: "1px solid #E1DBC9",
          boxShadow: "0 8px 28px rgba(45,69,48,0.14)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          pointerEvents: visible ? "auto" : "none",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-8px)",
        }}
      >
        {/* Regalo */}
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="flex-shrink-0">
          <rect x="3" y="10" width="18" height="11" rx="1.5" fill="#2D4530" />
          <rect x="2" y="7" width="20" height="4.5" rx="1.2" fill="#3F6B47" />
          <rect x="10.6" y="7" width="2.8" height="14" fill="#8E2C3A" />
          <path d="M12 7 C9 2 5 3.5 6.5 6 C7.3 7.2 10 7 12 7 Z" fill="#C9A44B" />
          <path d="M12 7 C15 2 19 3.5 17.5 6 C16.7 7.2 14 7 12 7 Z" fill="#C9A44B" />
        </svg>
        <p className="font-serif text-[15px] leading-snug" style={{ color: "#2D4530" }}>
          ¡Felices fiestas{" "}
          <em className="italic" style={{ color: "#C9A44B" }}>desde el Valle!</em>
        </p>
        <button
          type="button"
          onClick={() => setPhase("out")}
          aria-label="Cerrar saludo"
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-colors hover:bg-[#E1DBC9]"
          style={{ color: "rgba(45,69,48,0.6)" }}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
