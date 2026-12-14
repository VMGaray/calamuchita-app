"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { useHolidaySeason } from "@/lib/hooks/useHolidaySeason"
import {
  HOLIDAY_GREETING_KEY,
  HOLIDAY_SNOW_KEY,
  prefersReducedMotion,
} from "@/lib/holiday"

/**
 * Decoración de fiestas (nieve + saludo). Se monta en el layout raíz y se
 * enciende/apaga sola según isHolidaySeason(). Fuera de temporada no
 * renderiza nada; en el servidor tampoco (sin riesgo de hidratación).
 */
export default function HolidayDecor() {
  const active = useHolidaySeason()
  if (!active) return null
  return (
    <>
      <Snowfall />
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

/* ── Nevada ─────────────────────────────────────────────────────────── */

const FLAKE_COUNT = 36
const SNOW_FADE_AT = 4500   // ms: empieza a desvanecerse
const SNOW_REMOVE_AT = 6000 // ms: se desmonta del todo

// Colores de la paleta (nada de blanco puro ni rojo/verde de catálogo)
const FLAKE_COLORS = ["#F5F2EB", "#E1DBC9", "#D4B898", "#C9A44B", "#F5F2EB"]

// Pseudoaleatorio determinístico: mismo resultado en cada render, sin Math.random.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const FLAKES = Array.from({ length: FLAKE_COUNT }, (_, i) => ({
  left: rand(i, 1) * 100,             // %
  size: 3 + rand(i, 2) * 4,           // 3–7 px
  duration: 3.2 + rand(i, 3) * 2,     // 3.2–5.2 s
  delay: rand(i, 4) * 1.4,            // 0–1.4 s
  drift: (rand(i, 5) - 0.5) * 60,     // -30..30 px de vaivén lateral
  opacity: 0.6 + rand(i, 6) * 0.4,
  color: FLAKE_COLORS[i % FLAKE_COLORS.length],
}))

function Snowfall() {
  const [phase, setPhase] = useState<"on" | "fading" | "off">(() =>
    prefersReducedMotion() || alreadyShown(HOLIDAY_SNOW_KEY) ? "off" : "on"
  )
  const running = phase !== "off"

  useEffect(() => {
    if (!running) return
    markShown(HOLIDAY_SNOW_KEY)
    const t1 = setTimeout(() => setPhase("fading"), SNOW_FADE_AT)
    const t2 = setTimeout(() => setPhase("off"), SNOW_REMOVE_AT)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [running])

  if (phase === "off") return null

  return (
    <div
      aria-hidden="true"
      className="holiday-snow fixed inset-0 overflow-hidden"
      style={{
        zIndex: 200,
        pointerEvents: "none",
        opacity: phase === "fading" ? 0 : 1,
        transition: `opacity ${SNOW_REMOVE_AT - SNOW_FADE_AT}ms ease-out`,
      }}
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="holiday-flake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            background: f.color,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

/* ── Saludo ─────────────────────────────────────────────────────────── */

const GREETING_SHOW_AT = 900   // ms tras cargar
const GREETING_HIDE_AT = 7900  // se oculta solo (~7 s visible)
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
        {/* Estrellita dorada */}
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="flex-shrink-0">
          <path
            d="M12 2l2.2 6.6L21 12l-6.8 3.4L12 22l-2.2-6.6L3 12l6.8-3.4z"
            fill="#C9A44B"
          />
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
