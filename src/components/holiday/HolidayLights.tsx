"use client"

/**
 * Guirnalda navideña para el header: una rama de pino con esferas, un moño
 * y una estrella dorada. Va en una capa absoluta sobre el logo (en la franja
 * libre de arriba): no ocupa lugar en el layout, no toca el logo y no captura
 * toques. Todo es SVG inline (liviano, sin imágenes).
 */

// Curva de la guirnalda en el viewBox 130×24 (cuadrática P0 → C → P2)
const P0 = { x: 4, y: 4 }
const C = { x: 65, y: 22 }
const P2 = { x: 126, y: 3 }

function pointAt(t: number) {
  const u = 1 - t
  return {
    x: u * u * P0.x + 2 * u * t * C.x + t * t * P2.x,
    y: u * u * P0.y + 2 * u * t * C.y + t * t * P2.y,
  }
}

// Verdes de pino (de la paleta de la app, más un verde un poco más claro para que se lea sobre la foto)
const NEEDLE_COLORS = ["#2D4530", "#3F6B47", "#1A2B1D", "#557F57"]

// Agujas de pino: mechones cortos repartidos a lo largo de la curva (precalculado, siempre igual)
const NEEDLES = Array.from({ length: 44 }, (_, i) => {
  const t = i / 43
  const p = pointAt(t)
  return [-55, 0, 55, 180 - 55, 180 + 55].map((angle, j) => {
    const a = ((angle + (i % 2 ? 18 : -18)) * Math.PI) / 180
    const len = 3.2 + ((i + j) % 3) * 0.5
    return {
      x1: p.x,
      y1: p.y,
      x2: p.x + Math.cos(a) * len,
      y2: p.y + Math.sin(a) * len,
      color: NEEDLE_COLORS[(i + j) % NEEDLE_COLORS.length],
    }
  })
}).flat()

// Esferas colgando (dorado y bordó navideño)
const BAUBLES = [
  { t: 0.16, color: "#C9A44B", r: 2.6 },
  { t: 0.33, color: "#8E2C3A", r: 2.4 },
  { t: 0.67, color: "#8E2C3A", r: 2.4 },
  { t: 0.84, color: "#C9A44B", r: 2.6 },
].map(b => ({ ...b, ...pointAt(b.t) }))

const BOW = pointAt(0.5)

export default function HolidayLights({ solid }: { solid: boolean }) {
  // Sobre la foto del hero sumamos un halo crema suave para que el verde se lea.
  const halo = solid ? "none" : "drop-shadow(0 0 1.5px rgba(245,242,235,0.55))"

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 130 24"
      width="130"
      height="24"
      className="absolute -top-[16px] -left-2 sm:-left-4"
      style={{ pointerEvents: "none", overflow: "visible", filter: halo }}
    >
      {/* Rama de pino */}
      <g strokeLinecap="round" strokeWidth="1.1">
        {NEEDLES.map((n, i) => (
          <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.color} />
        ))}
      </g>

      {/* Esferas: gancho, bola y brillo */}
      {BAUBLES.map((b, i) => (
        <g key={i}>
          <line x1={b.x} y1={b.y} x2={b.x} y2={b.y + 3} stroke="#D4B898" strokeWidth="0.5" />
          <rect x={b.x - 1} y={b.y + 2.6} width="2" height="1.3" rx="0.3" fill="#D4B898" />
          <circle cx={b.x} cy={b.y + 3.9 + b.r} r={b.r} fill={b.color} />
          <circle cx={b.x - b.r * 0.35} cy={b.y + 3.9 + b.r * 0.65} r={b.r * 0.32} fill="#FDFCF9" opacity="0.75" />
        </g>
      ))}

      {/* Moño bordó en el centro */}
      <g transform={`translate(${BOW.x} ${BOW.y + 0.5})`}>
        <path d="M0 0 L-4.2 -2.6 L-4.2 2.6 Z" fill="#8E2C3A" />
        <path d="M0 0 L4.2 -2.6 L4.2 2.6 Z" fill="#8E2C3A" />
        <path d="M-0.6 0.6 L-2.4 5.2 M0.6 0.6 L2.4 5.2" stroke="#8E2C3A" strokeWidth="1.1" strokeLinecap="round" />
        <circle r="1.3" fill="#C9A44B" />
      </g>

      {/* Estrella dorada en la punta izquierda */}
      <path
        className="holiday-bulb"
        transform={`translate(${P0.x} ${P0.y})`}
        d="M0 -4.6 L1.25 -1.55 L4.4 -1.4 L1.95 0.6 L2.75 3.7 L0 1.95 L-2.75 3.7 L-1.95 0.6 L-4.4 -1.4 L-1.25 -1.55 Z"
        fill="#C9A44B"
        style={{ filter: "drop-shadow(0 0 2px #C9A44B)" }}
      />
    </svg>
  )
}
