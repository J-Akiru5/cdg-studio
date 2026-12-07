type RotatingSealProps = {
  className?: string;
  id?: string;
};

export default function RotatingSeal({
  className,
  id = "primary",
}: RotatingSealProps) {
  const pathId = `cdg-seal-path-${id}`;

  return (
    <div className={`seal ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="98"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.4"
        />
        <text
          fill="currentColor"
          fontSize="9"
          letterSpacing="3.1"
          style={{ fontFamily: "var(--font-label)" }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            CLARITY · PRECISION · CONSISTENCY · CRAFT ·
          </textPath>
        </text>
        <path
          d="M100 88v24M88 100h24"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.55"
        />
        <circle cx="100" cy="100" r="1.8" fill="currentColor" />
      </svg>
    </div>
  );
}
