/**
 * Silueta de Papá Noel en su trineo con tres renos (dibujo propio, SVG inline).
 * Mira hacia la derecha. viewBox 250×60.
 */

function Reindeer({ x, bob }: { x: number; bob: number }) {
  return (
    <g transform={`translate(${x} 6)`}>
      <g className="holiday-reindeer" style={{ animationDelay: `${bob}s` }}>
        {/* cuerpo */}
        <ellipse cx="25" cy="24" rx="14" ry="6.2" />
        {/* cuello y cabeza */}
        <path d="M33 20 L40 9 L45 10 L38 25 Z" />
        <ellipse cx="45" cy="10" rx="5.2" ry="3" transform="rotate(12 45 10)" />
        <path d="M47 10 L52.5 12.2 L51.5 14 L46 12.5 Z" />
        {/* oreja */}
        <path d="M41.5 8 L38.5 5.8 L41.8 6.4 Z" />
        {/* astas */}
        <g fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M43 7 L41 1 L37 -3 M41 1 L36.5 1 M39.5 -1.2 L39 -5" />
          <path d="M45.5 7 L46.5 1 L44.5 -4 M46.3 2 L50 -1 M45.6 -1.5 L48 -5" />
        </g>
        {/* cola */}
        <path d="M12 21 L7.5 18.5 L11 23 Z" />
        {/* patas en salto */}
        <g fill="none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M34 27 L42 31 L47 28.5" />
          <path d="M31 28 L37.5 34.5 L42 34" />
          <path d="M16 27 L7 31 L2 29.5" />
          <path d="M18.5 28.5 L11.5 35 L6.5 35.5" />
        </g>
      </g>
    </g>
  )
}

export default function SantaSleigh({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 -6 250 60" width="100%" height="100%" aria-hidden="true" style={{ overflow: "visible" }}>
      <g fill={fill} stroke={fill}>
        {/* Riendas: del trineo a cada reno */}
        <path d="M63 14 Q95 22 113 19 Q150 24 168 19 Q205 24 223 19" fill="none" strokeWidth="0.9" />

        {/* ── Trineo ── */}
        {/* patín con la punta enrulada */}
        <path
          d="M2 45 L58 45 Q68 45 68 38 Q68 33 63.5 33.5"
          fill="none"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M14 39 L12 45 M46 39 L48 45" fill="none" strokeWidth="1.8" strokeLinecap="round" />
        {/* caja del trineo */}
        <path d="M2 16 Q0 18 1 24 Q1 40 14 40 L54 40 Q63 40 65 31 L68 22 Q62 23 60 27 L8 27 Q7 20 5 16 Z" stroke="none" />
        {/* bolsa de regalos */}
        <path d="M9 25 Q6 12 17 8 Q14 4 18 3.5 Q20 6 21.5 7.5 Q31 10 29 25 Z" stroke="none" />
        {/* Papá Noel: cuerpo, cabeza, gorro con pompón y brazo con las riendas */}
        <path d="M30 31 Q29 17 38 15 Q46 16 46 31 Z" stroke="none" />
        <circle cx="39" cy="10.5" r="4.4" stroke="none" />
        <path d="M35 8 Q38 1 45 1 L49 4 Q44 4.5 43.5 8 Z" stroke="none" />
        <circle cx="50" cy="4.6" r="1.9" stroke="none" />
        <path d="M43 20 Q52 18 63 14" fill="none" strokeWidth="2.6" strokeLinecap="round" />

        {/* ── Renos ── */}
        <Reindeer x={70} bob={0} />
        <Reindeer x={125} bob={0.15} />
        <Reindeer x={180} bob={0.3} />
      </g>
    </svg>
  )
}
