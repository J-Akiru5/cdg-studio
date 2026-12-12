export default function BrandLogo({
  variant = "mark",
  id,
  className,
}: {
  variant?: "mark" | "full";
  id: string;
  className?: string;
}) {
  const hatchId = `brand-hatch-${id}`;
  const isFull = variant === "full";

  return (
    <svg
      viewBox={isFull ? "0 0 360 300" : "0 0 360 226"}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={hatchId}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.42"
          />
        </pattern>
      </defs>

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M28 214H332" strokeWidth="2.6" opacity="0.7" />
        <path d="M62 214V92L196 40V214" />
        <path d="M196 40L286 78V214" />
        <path d="M286 78L330 96V214" />
        <path d="M196 78L286 112V214" />
        <path d="M286 112L318 126V214" />
        <path d="M62 92L196 40" opacity="0.45" strokeWidth="2.4" />
        <path d="M196 42L288 80" opacity="0.35" strokeWidth="2.4" />
        <path d="M64 96L196 44" opacity="0.3" strokeWidth="2" />
        <path d="M196 40V214" strokeWidth="2.6" opacity="0.65" />

        <path d="M96 214V104L196 62V214Z" fill={`url(#${hatchId})`} />
        <path d="M286 112L318 126V214H286Z" fill={`url(#${hatchId})`} />

        <path d="M120 214V96" strokeWidth="2" opacity="0.5" />
        <path d="M144 214V88" strokeWidth="2" opacity="0.5" />
        <path d="M168 214V80" strokeWidth="2" opacity="0.5" />
        <path d="M210 214V96" strokeWidth="2" opacity="0.5" />
        <path d="M234 214V88" strokeWidth="2" opacity="0.5" />
        <path d="M258 214V80" strokeWidth="2" opacity="0.5" />
        <path d="M282 214V72" strokeWidth="2" opacity="0.5" />
      </g>

      {isFull ? (
        <>
          <text
            className="brand-logo__cdg"
            x="180"
            y="260"
            textAnchor="middle"
          >
            CDG
          </text>
          <text
            className="brand-logo__name"
            x="180"
            y="286"
            textAnchor="middle"
          >
            CAM DESIGN GROUP
          </text>
        </>
      ) : null}
    </svg>
  );
}
