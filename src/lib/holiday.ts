/**
 * Decoración de fiestas: configuración y lógica de fechas.
 * Para el año que viene alcanza con tocar HOLIDAY_SEASON (día y mes, sin año).
 */

export const HOLIDAY_SEASON = {
  start: { month: 12, day: 14 }, // 15/12 inclusive
  end: { month: 1, day: 6 },     // 06/01 inclusive
} as const

const AR_TIMEZONE = "America/Argentina/Cordoba"

/** Mes y día de `date` según la hora de Argentina (no la del dispositivo). */
function argentinaMonthDay(date: Date): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: AR_TIMEZONE,
    month: "numeric",
    day: "numeric",
  }).formatToParts(date)
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value)
  return { month: get("month"), day: get("day") }
}

/** true si `date` cae dentro de la temporada (soporta rangos que cruzan el año). */
export function isHolidaySeason(date: Date = new Date()): boolean {
  const { month, day } = argentinaMonthDay(date)
  const md = month * 100 + day
  const start = HOLIDAY_SEASON.start.month * 100 + HOLIDAY_SEASON.start.day
  const end = HOLIDAY_SEASON.end.month * 100 + HOLIDAY_SEASON.end.day
  return start <= end ? md >= start && md <= end : md >= start || md <= end
}

/* ── Forzado manual, SOLO en desarrollo ──────────────────────────────
 * ?navidad=1 la enciende y ?navidad=0 la apaga, fuera de fecha.
 * Se guarda en sessionStorage para que sobreviva la navegación interna.
 * En producción esto no hace nada. */
const DEV_OVERRIDE_KEY = "holiday_dev_override"

function devOverride(): boolean | null {
  if (process.env.NODE_ENV === "production") return null
  try {
    const param = new URLSearchParams(window.location.search).get("navidad")
    if (param === "1" || param === "0") sessionStorage.setItem(DEV_OVERRIDE_KEY, param)
    const stored = sessionStorage.getItem(DEV_OVERRIDE_KEY)
    return stored === null ? null : stored === "1"
  } catch {
    return null
  }
}

/** Versión para el navegador: tiene en cuenta el forzado de desarrollo. */
export function isHolidaySeasonClient(): boolean {
  return devOverride() ?? isHolidaySeason()
}

/** Claves de sessionStorage para mostrar cada efecto una sola vez por sesión. */
export const HOLIDAY_SNOW_KEY = "holiday_snow_shown"
export const HOLIDAY_GREETING_KEY = "holiday_greeting_shown"

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
}
