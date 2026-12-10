"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

type HourRow = { day_of_week: number; opens_at: string; closes_at: string; is_closed: boolean }

const DIA_LARGO = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
// Orden de la semana al desplegar: Lunes → Domingo
const ORDEN_SEMANA = [1, 2, 3, 4, 5, 6, 0]

const hhmm = (t?: string) => (t ?? "").slice(0, 5)

/** Turnos de un día ordenados por hora de apertura. null = sin horario cargado ese día. */
function turnosDelDia(hours: HourRow[], day: number): { cerrado: boolean; turnos: string[] } | null {
  const rows = hours.filter(h => h.day_of_week === day)
  if (rows.length === 0) return null
  const abiertos = rows.filter(r => !r.is_closed)
  if (abiertos.length === 0) return { cerrado: true, turnos: [] }
  const turnos = [...abiertos]
    .sort((a, b) => hhmm(a.opens_at).localeCompare(hhmm(b.opens_at)))
    .map(r => `${hhmm(r.opens_at)} — ${hhmm(r.closes_at)}`)
  return { cerrado: false, turnos }
}

const TEMAS = {
  dark: {
    hoyBox:    "bg-white/10 rounded-xl px-3 py-2.5",
    hoyDia:    "text-white font-bold text-sm",
    hoyEtiq:   "text-white/50 text-[10px] uppercase tracking-wider",
    hoyHora:   "text-white font-bold text-sm",
    cerrado:   "text-white/40",
    fila:      "text-white/60 text-xs",
    filaHoy:   "text-white font-bold text-xs",
    boton:     "text-white/70 hover:text-white",
    separador: "border-white/10",
  },
  light: {
    hoyBox:    "rounded-xl px-3 py-2.5 bg-[rgba(45,69,48,0.06)]",
    hoyDia:    "text-[#2D4530] font-bold text-sm",
    hoyEtiq:   "text-[rgba(45,69,48,0.45)] text-[10px] uppercase tracking-wider",
    hoyHora:   "text-[#2D4530] font-bold text-sm",
    cerrado:   "text-[#C4B9A8]",
    fila:      "text-[rgba(45,69,48,0.60)] text-sm",
    filaHoy:   "text-[#2D4530] font-bold text-sm",
    boton:     "text-[rgba(45,69,48,0.65)] hover:text-[#2D4530]",
    separador: "border-stone-100",
  },
} as const

export default function HorariosSemana({
  hours,
  todayIdx,
  variant = "light",
}: {
  hours: HourRow[] | null | undefined
  todayIdx: number
  variant?: "dark" | "light"
}) {
  const [abierto, setAbierto] = useState(false)
  if (!hours || hours.length === 0) return null

  const t   = TEMAS[variant]
  const hoy = turnosDelDia(hours, todayIdx)

  return (
    <div>
      {/* ── Hoy, completo ── */}
      <div className={`${t.hoyBox} flex justify-between items-start gap-3`}>
        <div className="flex flex-col">
          <span className={t.hoyEtiq}>Hoy</span>
          <span className={t.hoyDia}>{DIA_LARGO[todayIdx]}</span>
        </div>
        <div className="flex flex-col items-end text-right">
          {!hoy ? (
            <span className={`${t.hoyHora} ${t.cerrado}`}>Sin horario cargado</span>
          ) : hoy.cerrado ? (
            <span className={`${t.hoyHora} ${t.cerrado}`}>Cerrado</span>
          ) : (
            hoy.turnos.map(turno => (
              <span key={turno} className={`${t.hoyHora} whitespace-nowrap tabular-nums`}>{turno}</span>
            ))
          )}
        </div>
      </div>

      {/* ── Ver más ── */}
      <button
        type="button"
        onClick={() => setAbierto(v => !v)}
        aria-expanded={abierto}
        className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold transition-colors ${t.boton}`}
      >
        {abierto ? "Ver menos" : "Ver todos los horarios"}
        <ChevronDown size={14} className={`transition-transform ${abierto ? "rotate-180" : ""}`} />
      </button>

      {abierto && (
        <div className="mt-2">
          {ORDEN_SEMANA.map(day => {
            const info = turnosDelDia(hours, day)
            if (!info) return null
            const esHoy = day === todayIdx
            return (
              <div key={day} className={`flex justify-between items-start gap-3 py-1.5 border-b last:border-0 ${t.separador} ${esHoy ? t.filaHoy : t.fila}`}>
                <span className="shrink-0">{DIA_LARGO[day]}</span>
                <span className="flex flex-col items-end text-right">
                  {info.cerrado
                    ? <span className={t.cerrado}>Cerrado</span>
                    : info.turnos.map(turno => <span key={turno} className="whitespace-nowrap tabular-nums">{turno}</span>)}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
