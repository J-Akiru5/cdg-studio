export default function PrintingPrinter() {
  return (
    <svg
      viewBox="0 0 360 280"
      className="printing-printer"
      role="img"
      aria-label="Illustration of a large-format printer"
    >
      <defs>
        <pattern
          id="print-halftone"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.15" fill="#1e1f1a" opacity="0.28" />
        </pattern>
      </defs>

      <rect x="96" y="10" width="168" height="58" fill="#f2f0e9" stroke="#1e1f1a" />
      <rect x="108" y="22" width="144" height="34" fill="#e8e5dc" stroke="#1e1f1a" />

      <rect x="28" y="68" width="304" height="126" fill="#1e1f1a" />
      <rect x="28" y="68" width="304" height="126" fill="url(#print-halftone)" />
      <rect
        x="58"
        y="114"
        width="244"
        height="12"
        fill="var(--color-orange-deep)"
      />
      <rect x="58" y="88" width="56" height="10" fill="#f2f0e9" />
      <circle cx="300" cy="94" r="6" fill="var(--color-orange)" />
      <rect x="272" y="110" width="30" height="7" fill="#f2f0e9" />

      <rect x="92" y="126" width="176" height="86" fill="#f2f0e9" stroke="#1e1f1a" />
      <rect
        x="92"
        y="126"
        width="176"
        height="86"
        fill="url(#print-halftone)"
        opacity="0.22"
      />
      <rect x="112" y="144" width="112" height="8" fill="#1e1f1a" opacity="0.48" />
      <rect x="112" y="160" width="136" height="6" fill="#1e1f1a" opacity="0.32" />
      <rect x="112" y="174" width="92" height="6" fill="#1e1f1a" opacity="0.32" />

      <rect x="46" y="194" width="268" height="34" fill="#2b2c26" />
      <rect x="68" y="204" width="224" height="10" fill="#f2f0e9" />
      <rect x="86" y="228" width="188" height="22" fill="#1e1f1a" />
      <rect x="100" y="234" width="160" height="8" fill="#e8e5dc" />

      <text
        x="58"
        y="84"
        fill="#f2f0e9"
        fontFamily="var(--font-label), monospace"
        fontSize="9"
        letterSpacing="2"
      >
        CDG PRINT
      </text>
    </svg>
  );
}
