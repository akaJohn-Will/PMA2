interface PmaSealProps {
  className?: string;
}

/**
 * TEMPORARY EDITABLE CONCEPT EMBLEM
 * This SVG is a placeholder maritime crest created solely for concept presentation.
 * Replace with the official Pakistan Marine Academy (PMA) logo asset (SVG/PNG) once approved.
 */
export function PmaSeal({ className = 'w-24 h-24' }: PmaSealProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Temporary concept maritime emblem for Pakistan Marine Academy, Karachi (placeholder pending official logo)"
    >
      <defs>
        <path id="pmaSealTopArc" d="M 28,100 A 72,72 0 1,1 172,100" fill="none" />
        <path id="pmaSealBottomArc" d="M 176,100 A 76,76 0 1,1 24,100" fill="none" />
      </defs>

      {/* Outer white rim & deep navy band */}
      <circle cx="100" cy="100" r="98" fill="#FFFFFF" stroke="#0B2D63" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="91" fill="#0B2D63" />
      <circle cx="100" cy="100" r="65" fill="#0E6B4E" stroke="#C59B27" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="59" fill="#FFFFFF" stroke="#C59B27" strokeWidth="1.5" />

      {/* Top rim text */}
      <text
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="1.6"
      >
        <textPath href="#pmaSealTopArc" startOffset="50%" textAnchor="middle">
          PAKISTAN MARINE ACADEMY
        </textPath>
      </text>

      {/* Bottom rim text */}
      <text
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="2.2"
      >
        <textPath href="#pmaSealBottomArc" startOffset="50%" textAnchor="middle">
          KARACHI · EST. 1962
        </textPath>
      </text>

      {/* Side decorative markers */}
      <circle cx="24" cy="116" r="2.6" fill="#C59B27" />
      <circle cx="176" cy="116" r="2.6" fill="#C59B27" />

      {/* Compass ring & maritime ticks */}
      <circle cx="100" cy="100" r="46" fill="none" stroke="#0B2D63" strokeWidth="1.2" opacity="0.25" />
      <g stroke="#0B2D63" strokeWidth="1.5" opacity="0.35">
        <line x1="100" y1="50" x2="100" y2="57" />
        <line x1="100" y1="143" x2="100" y2="150" />
        <line x1="50" y1="100" x2="57" y2="100" />
        <line x1="143" y1="100" x2="150" y2="100" />
      </g>

      {/* Laurel accents */}
      <path
        d="M58 126 C49 112, 49 92, 58 78 C62 92, 62 110, 66 126 Z"
        fill="#C59B27"
        opacity="0.9"
      />
      <path
        d="M142 126 C151 112, 151 92, 142 78 C138 92, 138 110, 134 126 Z"
        fill="#C59B27"
        opacity="0.9"
      />

      {/* Central Fouled Maritime Anchor */}
      <g stroke="#0B2D63" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="100" cy="72" r="6" strokeWidth="3" />
        <line x1="100" y1="78" x2="100" y2="128" />
        <line x1="82" y1="90" x2="118" y2="90" />
        <path d="M74 114 C80 132, 120 132, 126 114" />
        <path d="M71 118 L74 110 L81 116" strokeWidth="2.8" />
        <path d="M129 118 L126 110 L119 116" strokeWidth="2.8" />
      </g>

      {/* Subtle gold inner bar highlight */}
      <path
        d="M68 136 Q100 146 132 136 L136 144 Q100 155 64 144 Z"
        fill="#0B2D63"
      />
      <text
        x="100"
        y="147"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="1.2"
      >
        CONCEPT EMBLEM
      </text>
    </svg>
  );
}
