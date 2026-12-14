"use client"

/**
 * Guirnalda de lucecitas para el header. Va en una capa absoluta sobre el
 * logo (en la franja libre de arriba): no ocupa lugar en el layout, no toca
 * el logo y no captura toques.
 */

// Lucecitas sobre la curva del cable (x, y en el viewBox 120×14)
const BULBS = [
  { x: 6, y: 4.2, color: "#C9A44B" },
  { x: 22, y: 7.4, color: "#D4B898" },
  { x: 38, y: 9.4, color: "#A3B18A" },
  { x: 54, y: 10.3, color: "#C9A44B" },
  { x: 70, y: 10.1, color: "#D4B898" },
  { x: 86, y: 8.9, color: "#A3B18A" },
  { x: 102, y: 6.6, color: "#C9A44B" },
  { x: 116, y: 3.6, color: "#D4B898" },
]

export default function HolidayLights({ solid }: { solid: boolean }) {
  // Sobre la foto del hero el cable es crema; sobre el fondo arena, verde pino suave.
  const wire = solid ? "rgba(45,69,48,0.35)" : "rgba(245,242,235,0.75)"

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 14"
      width="120"
      height="14"
      className="absolute -top-[14px] -left-1 sm:-left-3"
      style={{ pointerEvents: "none", overflow: "visible" }}
    >
      <path d="M0 2 Q60 18 120 1" fill="none" stroke={wire} strokeWidth="0.9" strokeLinecap="round" />
      {BULBS.map((b, i) => (
        <g key={i}>
          {/* casquillo */}
          <rect x={b.x - 0.9} y={b.y - 1.6} width="1.8" height="1.6" rx="0.4" fill={wire} />
          <circle
            className="holiday-bulb"
            cx={b.x}
            cy={b.y + 1.4}
            r="2"
            fill={b.color}
            style={{
              animationDelay: `${(i % 3) * 0.6}s`,
              filter: `drop-shadow(0 0 2px ${b.color})`,
            }}
          />
        </g>
      ))}
    </svg>
  )
}
