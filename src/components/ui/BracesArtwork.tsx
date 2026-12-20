import { cn } from "@/lib/utils";

interface BracesArtworkProps {
  className?: string;
}

/**
 * Architectural editorial still-life graphic for Orthodontic Braces.
 * Designed in warm ivory, champagne brass, deep midnight navy, and muted teal
 * to sit seamlessly alongside the studio photography.
 */
export function BracesArtwork({ className }: BracesArtworkProps) {
  const brackets = [
    { x: 132, y: 196, r: -24, scale: 0.86 },
    { x: 184, y: 170, r: -14, scale: 0.96 },
    { x: 244, y: 155, r: -5, scale: 1.04 },
    { x: 300, y: 151, r: 0, scale: 1.08 },
    { x: 356, y: 155, r: 5, scale: 1.04 },
    { x: 416, y: 170, r: 14, scale: 0.96 },
    { x: 468, y: 196, r: 24, scale: 0.86 },
  ];

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#efe8dc]",
        className
      )}
      role="img"
      aria-label="Minimalist architectural illustration of translucent ceramic orthodontic braces and a fine champagne archwire"
    >
      {/* Layered warm ivory studio lighting backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, rgba(255,253,249,0.96) 0%, rgba(242,235,223,0.92) 48%, rgba(226,216,200,0.95) 100%)",
        }}
      />
      {/* Deep navy architectural corner recess */}
      <div
        className="absolute -right-12 -top-12 h-52 w-52 rounded-full opacity-20 blur-2xl"
        style={{ background: "#0F1B2D" }}
      />
      {/* Soft muted teal atmospheric bounce */}
      <div
        className="absolute -bottom-16 left-10 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ background: "#2B676B" }}
      />

      {/* Sculptural SVG composition */}
      <svg
        viewBox="0 0 600 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="plinthGrad" x1="0" y1="260" x2="600" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F9F5EE" />
            <stop offset="55%" stopColor="#EAE1D2" />
            <stop offset="100%" stopColor="#D7CAB5" />
          </linearGradient>
          <linearGradient id="navyWall" x1="420" y1="0" x2="600" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A2C44" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0F1B2D" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="archWire" x1="88" y1="210" x2="512" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B09362" />
            <stop offset="28%" stopColor="#E6D2AC" />
            <stop offset="52%" stopColor="#C6B089" />
            <stop offset="76%" stopColor="#F0E1C2" />
            <stop offset="100%" stopColor="#9C8359" />
          </linearGradient>
          <linearGradient id="ceramicBracket" x1="-18" y1="-16" x2="18" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#F3EFE8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#D7CEBF" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="shadowArch" x1="120" y1="280" x2="480" y2="335" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F1B2D" stopOpacity="0.03" />
            <stop offset="50%" stopColor="#2B676B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0F1B2D" stopOpacity="0.04" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="bracketShadow" x="-40%" y="-40%" width="180%" height="200%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0F1B2D" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Subtle geometric architectural backdrop panel */}
        <path d="M435 0H600V295H435V0Z" fill="url(#navyWall)" />
        <path d="M435 0V295" stroke="#C6B089" strokeOpacity="0.45" strokeWidth="1" />

        {/* Architectural hairline grid rings */}
        <circle cx="300" cy="240" r="196" stroke="#0F1B2D" strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="300" cy="240" r="154" stroke="#C6B089" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 7" />

        {/* Sculpted warm limestone stepped plinth */}
        <path d="M0 288C110 270 210 264 300 264C390 264 490 270 600 288V450H0V288Z" fill="url(#plinthGrad)" />
        <path d="M0 288C110 270 210 264 300 264C390 264 490 270 600 288" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.4" />

        {/* Subtle travertine floor arch shadow */}
        <path
          d="M112 318C165 278 228 262 300 262C372 262 435 278 488 318"
          stroke="url(#shadowArch)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#softGlow)"
        />

        {/* Subtle translucent glass ribbon behind arch */}
        <path
          d="M90 226C148 168 222 142 300 142C378 142 452 168 510 226"
          stroke="#FFFFFF"
          strokeOpacity="0.5"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M90 226C148 168 222 142 300 142C378 142 452 168 510 226"
          stroke="#2B676B"
          strokeOpacity="0.09"
          strokeWidth="36"
          strokeLinecap="round"
        />

        {/* Secondary fine guide line */}
        <path
          d="M84 234C146 174 221 150 300 150C379 150 454 174 516 234"
          stroke="#2B676B"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Translucent ceramic brackets along the orthodontic arc */}
        {brackets.map((b, i) => (
          <g
            key={i}
            transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.scale})`}
            filter="url(#bracketShadow)"
          >
            {/* Rounded chamfered translucent ceramic block */}
            <rect
              x="-16"
              y="-15"
              width="32"
              height="30"
              rx="8"
              fill="url(#ceramicBracket)"
              stroke="#FFFFFF"
              strokeOpacity="0.95"
              strokeWidth="1.2"
            />
            {/* Inner vertical precision slot detail */}
            <rect x="-4" y="-12" width="8" height="24" rx="2.5" fill="#E5DDD0" fillOpacity="0.65" />
            {/* Tiny muted teal optical highlight */}
            <circle cx="-8" cy="-8" r="2.2" fill="#2B676B" fillOpacity="0.28" />
            {/* Soft champagne inner chamfer */}
            <rect
              x="-14"
              y="-3.5"
              width="28"
              height="7"
              rx="2"
              fill="#0F1B2D"
              fillOpacity="0.07"
            />
          </g>
        ))}

        {/* Precision brushed-champagne orthodontic archwire */}
        <path
          d="M86 226C146 171 221 151 300 151C379 151 454 171 514 226"
          stroke="#0F1B2D"
          strokeOpacity="0.16"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M86 223C146 168 221 148 300 148C379 148 454 168 514 223"
          stroke="url(#archWire)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M110 204C166 163 231 146.5 300 146.5C369 146.5 434 163 490 204"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Delicate chamfered micro-studs centering wire inside brackets */}
        {brackets.map((b, i) => (
          <circle
            key={`pin-${i}`}
            cx={b.x}
            cy={b.y - 2}
            r="2.4"
            fill="#C6B089"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
        ))}

        {/* Subtle editorial caption rule */}
        <line x1="68" y1="382" x2="128" y2="382" stroke="#C6B089" strokeWidth="1.2" />
        <circle cx="136" cy="382" r="2.2" fill="#2B676B" />
      </svg>
    </div>
  );
}
