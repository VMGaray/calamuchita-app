/**
 * Guirnalda navideña de pino que cuelga a lo ancho de todo el borde de arriba
 * del header. Es un SVG chico (un tramo de 2 curvas) que se repite como fondo:
 * liviano, sin imágenes, y no captura toques. Va detrás del contenido del
 * header (z-index -1 dentro del header), así nunca tapa los botones.
 */

const TILE_W = 300
const TILE_H = 44
const HOOK_Y = 5
const SAG_Y = 30 // punto de control de la curva (la caída real es la mitad)

const NEEDLE_COLORS = ["#2D4530", "#3F6B47", "#1A2B1D", "#557F57"]
const GOLD = "#C9A44B"
const BORDO = "#8E2C3A"
const CREAM = "#FDFCF9"

function swagPoint(x0: number, x1: number, t: number) {
  const u = 1 - t
  const cx = (x0 + x1) / 2
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * HOOK_Y + 2 * u * t * SAG_Y + t * t * HOOK_Y,
  }
}

function needles(x0: number, x1: number): string {
  let out = ""
  const n = 46
  for (let i = 0; i <= n; i++) {
    const p = swagPoint(x0, x1, i / n)
    for (let j = 0; j < 6; j++) {
      const angle = ((j * 60 + (i % 2 ? 25 : -5)) * Math.PI) / 180
      const len = 4.6 + ((i + j) % 3) * 0.9
      const x2 = (p.x + Math.cos(angle) * len).toFixed(1)
      const y2 = (p.y + Math.sin(angle) * len).toFixed(1)
      const c = NEEDLE_COLORS[(i + j) % NEEDLE_COLORS.length]
      out += `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${x2}" y2="${y2}" stroke="${c}"/>`
    }
  }
  return out
}

function bauble(x: number, y: number, color: string, r: number): string {
  return (
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 5}" stroke="#D4B898" stroke-width="0.8"/>` +
    `<rect x="${x - 1.6}" y="${y + 4.5}" width="3.2" height="2.2" rx="0.5" fill="#D4B898"/>` +
    `<circle cx="${x}" cy="${y + 6.5 + r}" r="${r}" fill="${color}"/>` +
    `<circle cx="${x - r * 0.35}" cy="${y + 6.5 + r * 0.62}" r="${r * 0.3}" fill="${CREAM}" opacity="0.8"/>`
  )
}

function bow(x: number, y: number): string {
  return (
    `<g transform="translate(${x} ${y})">` +
    `<path d="M0 0 L-7 -4.5 L-7 4.5 Z" fill="${BORDO}"/>` +
    `<path d="M0 0 L7 -4.5 L7 4.5 Z" fill="${BORDO}"/>` +
    `<path d="M-1 1 L-3.6 9 M1 1 L3.6 9" stroke="${BORDO}" stroke-width="1.8" stroke-linecap="round"/>` +
    `<circle r="2" fill="${GOLD}"/></g>`
  )
}

// Dos tramos por mosaico: esfera dorada en uno y bordó en el otro.
// Los moños van en los ganchos (x = 0, 150, 300); el de los bordes se completa
// con el mosaico vecino al repetirse.
const mid1 = swagPoint(0, 150, 0.5)
const mid2 = swagPoint(150, 300, 0.5)
const TILE_SVG =
  `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_W}" height="${TILE_H}" viewBox="0 0 ${TILE_W} ${TILE_H}">` +
  `<g stroke-width="1.6" stroke-linecap="round">${needles(0, 150)}${needles(150, 300)}</g>` +
  bauble(mid1.x, mid1.y, GOLD, 5) +
  bauble(mid2.x, mid2.y, BORDO, 5) +
  bauble(swagPoint(0, 150, 0.25).x, swagPoint(0, 150, 0.25).y, BORDO, 3.4) +
  bauble(swagPoint(150, 300, 0.75).x, swagPoint(150, 300, 0.75).y, GOLD, 3.4) +
  bow(0, HOOK_Y) +
  bow(150, HOOK_Y) +
  bow(300, HOOK_Y) +
  `</svg>`

const TILE_URL = `url("data:image/svg+xml,${encodeURIComponent(TILE_SVG)}")`

export default function HolidayGarland() {
  return (
    <div
      aria-hidden="true"
      className="holiday-garland absolute inset-x-0 top-0"
      style={{
        zIndex: -1,
        pointerEvents: "none",
        backgroundImage: TILE_URL,
        backgroundRepeat: "repeat-x",
        backgroundPosition: "center top",
      }}
    />
  )
}
