type BrandLogoProps = {
  variant?: "light" | "dark";
  layout?: "monogram" | "full";
  className?: string;
};

export default function BrandLogo({
  variant = "light",
  layout = "monogram",
  className,
}: BrandLogoProps) {
  const full = layout === "full";

  return (
    <svg
      viewBox={full ? "0 0 420 200" : "0 0 360 110"}
      className={`brand-lockup brand-lockup--${variant} ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <g transform={full ? "translate(39 0)" : undefined}>
        <text className="brand-lockup__c" x="12" y="88" fontSize="100">
          C
        </text>
        <rect
          className="brand-lockup__bar"
          x="106"
          y="8"
          width="2.5"
          height="84"
        />
        <text className="brand-lockup__letter" x="132" y="88" fontSize="100">
          D
        </text>
        <rect
          className="brand-lockup__bar"
          x="226"
          y="8"
          width="2.5"
          height="84"
        />
        <text className="brand-lockup__letter" x="252" y="88" fontSize="100">
          G
        </text>
      </g>

      {full ? (
        <g textAnchor="middle">
          <text
            className="brand-lockup__name"
            x="210"
            y="162"
            fontSize="20"
            fontWeight="300"
            letterSpacing="8"
          >
            CAM DESIGN GROUP
          </text>
          <text
            className="brand-lockup__descriptor"
            x="210"
            y="185"
            fontSize="11"
            fontWeight="400"
            letterSpacing="2.6"
          >
            ARCHITECTURE   INTERIOR DESIGN   CONSULTANCY
          </text>
        </g>
      ) : null}
    </svg>
  );
}
