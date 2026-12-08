// Ilustracion decorativa: siluetas genericas de jugadores y un estadio,
// sin representar a ninguna persona real identificable. Puramente
// ornamental, por eso aria-hidden.
export default function HeroBackground() {
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Estadio: tribunas + reflectores, apoyado en el borde inferior */}
      <g fill="#1f2422" opacity="0.14">
        <path d="M0 500 L0 430 Q600 350 1200 430 L1200 500 Z" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={i * 90} y={420 - (i % 2) * 10} width="46" height="80" rx="4" />
        ))}
        {/* reflectores */}
        <rect x="40" y="330" width="10" height="100" />
        <circle cx="45" cy="320" r="22" />
        <rect x="1130" y="330" width="10" height="100" />
        <circle cx="1135" cy="320" r="22" />
      </g>

      {/* Siluetas genericas, cerca del centro (no de los bordes) para que
          sobrevivan el recorte de "slice" en ventanas no ultra-anchas, y
          lo bastante abajo para no tapar el titulo/logo centrados. */}
      <g fill="#7a2a2a" opacity="0.2" transform="translate(300 340) scale(1.1)">
        <circle cx="30" cy="10" r="14" />
        <path d="M24 24 Q40 30 46 55 L36 95 L22 95 L28 58 Q16 50 4 70 L-6 64 Q6 36 24 24 Z" />
        <path d="M46 55 Q66 60 74 80 L64 86 Q54 68 40 64 Z" />
        <circle cx="78" cy="92" r="9" />
      </g>

      <g fill="#1f2422" opacity="0.16" transform="translate(800 345) scale(1.05)">
        <circle cx="20" cy="46" r="13" />
        <path d="M14 58 Q0 50 -10 30 L0 22 Q10 40 22 46 Z" />
        <path d="M26 56 Q48 60 60 40 L70 46 Q58 76 28 72 Z" />
        <path d="M22 70 Q10 90 -14 94 L-10 104 Q20 100 34 76 Z" />
      </g>

      {/* Dos siluetas mas, un poco mas cerca de los bordes que las de
          arriba, para sumar densidad sin repetir el recorte de "slice". */}
      <g fill="#7a2a2a" opacity="0.14" transform="translate(130 352) scale(0.95) scale(-1,1)">
        <circle cx="30" cy="10" r="14" />
        <path d="M24 24 Q40 30 46 55 L36 95 L22 95 L28 58 Q16 50 4 70 L-6 64 Q6 36 24 24 Z" />
        <path d="M46 55 Q66 60 74 80 L64 86 Q54 68 40 64 Z" />
        <circle cx="78" cy="92" r="9" />
      </g>

      <g fill="#1f2422" opacity="0.13" transform="translate(1000 350) scale(0.9)">
        <circle cx="20" cy="46" r="13" />
        <path d="M14 58 Q0 50 -10 30 L0 22 Q10 40 22 46 Z" />
        <path d="M26 56 Q48 60 60 40 L70 46 Q58 76 28 72 Z" />
        <path d="M22 70 Q10 90 -14 94 L-10 104 Q20 100 34 76 Z" />
      </g>

      {/* Una tercera, de cuerpo cabeceando, centrada un poco mas abajo de
          la tribuna para no competir con el logo/titulo. */}
      <g fill="#7a2a2a" opacity="0.12" transform="translate(560 405) scale(0.85)">
        <circle cx="20" cy="4" r="13" />
        <path d="M14 16 Q4 24 0 42 L10 46 Q14 30 24 22 Z" />
        <path d="M26 18 Q46 24 54 44 L44 48 Q38 30 26 26 Z" />
        <path d="M18 40 Q22 60 16 78 L6 76 Q10 56 8 42 Z" />
        <path d="M22 40 Q34 58 32 78 L42 78 Q42 56 32 42 Z" />
      </g>
    </svg>
  )
}
