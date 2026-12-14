"use client"

import { useEffect, useState } from "react"
import SantaSleigh from "@/components/holiday/SantaSleigh"
import { HOLIDAY_SNOW_KEY, prefersReducedMotion } from "@/lib/holiday"

/**
 * Papá Noel con sus renos cruza la pantalla una vez por sesión, por arriba
 * (a la altura del cielo de la foto de inicio), dejando una estela dorada.
 * No captura toques y no se muestra con "reducir movimiento".
 */

const FLY_MS = 7500

// Estela de destellos dorados (posiciones fijas, sin Math.random)
const SPARKLES = [
  { x: -8, y: 34, s: 5, d: 0 },
  { x: -22, y: 28, s: 3.5, d: 0.25 },
  { x: -36, y: 37, s: 4.5, d: 0.5 },
  { x: -52, y: 30, s: 3, d: 0.15 },
  { x: -66, y: 36, s: 4, d: 0.4 },
  { x: -82, y: 31, s: 2.8, d: 0.65 },
]

function alreadyShown(): boolean {
  try { return sessionStorage.getItem(HOLIDAY_SNOW_KEY) === "1" } catch { return false }
}

export default function SantaFlyby() {
  const [on, setOn] = useState(() => !prefersReducedMotion() && !alreadyShown())

  useEffect(() => {
    if (!on) return
    try { sessionStorage.setItem(HOLIDAY_SNOW_KEY, "1") } catch {}
    const t = setTimeout(() => setOn(false), FLY_MS + 300)
    return () => clearTimeout(t)
  }, [on])

  if (!on) return null

  return (
    <div
      aria-hidden="true"
      className="holiday-flyby fixed inset-x-0 overflow-hidden"
      style={{ zIndex: 200, pointerEvents: "none" }}
    >
      <div className="holiday-flyby-track" style={{ animationDuration: `${FLY_MS}ms` }}>
        {/* estela */}
        {SPARKLES.map((p, i) => (
          <svg
            key={i}
            className="holiday-sparkle absolute"
            viewBox="-5 -5 10 10"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.s * 2.4,
              height: p.s * 2.4,
              animationDelay: `${p.d}s`,
            }}
          >
            <path d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z" fill="#C9A44B" />
          </svg>
        ))}
        {/* silueta crema con sombra verde oscura: se lee sobre la foto y sobre fondos claros */}
        <div
          className="w-full h-full"
          style={{ filter: "drop-shadow(0 0 1.5px rgba(26,43,29,0.9)) drop-shadow(0 2px 6px rgba(26,43,29,0.55))" }}
        >
          <SantaSleigh fill="#FDFCF9" />
        </div>
      </div>
    </div>
  )
}
