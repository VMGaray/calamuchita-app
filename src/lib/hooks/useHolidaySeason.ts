import { useSyncExternalStore } from "react"
import { isHolidaySeasonClient } from "@/lib/holiday"

const noopSubscribe = () => () => {}

/**
 * Seguro para hidratación: en el servidor y durante la hidratación devuelve
 * false (no se renderiza nada); recién en el cliente evalúa la fecha.
 */
export function useHolidaySeason(): boolean {
  return useSyncExternalStore(noopSubscribe, isHolidaySeasonClient, () => false)
}
