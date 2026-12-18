import Image from "next/image";

type BrandLogoProps = {
  variant?: "auto" | "light" | "dark";
  layout?: "monogram" | "full";
  className?: string;
  priority?: boolean;
};

const SOURCES = {
  light: {
    monogram: "/images/brand/cdg-monogram-light.png",
    full: "/images/brand/cdg-logo-light.png",
  },
  dark: {
    monogram: "/images/brand/cdg-monogram-dark.png",
    full: "/images/brand/cdg-logo-dark.png",
  },
} as const;

const SIZES = {
  monogram: { width: 502, height: 290 },
  full: { width: 858, height: 425 },
} as const;

export default function BrandLogo({
  variant = "auto",
  layout = "monogram",
  className,
  priority = false,
}: BrandLogoProps) {
  const size = SIZES[layout];
  const showLight = variant === "auto" || variant === "light";
  const showDark = variant === "auto" || variant === "dark";

  return (
    <span
      className={`brand-lockup brand-lockup--${variant} ${className ?? ""}`.trim()}
      aria-hidden="true"
    >
      {showLight ? (
        <Image
          src={SOURCES.light[layout]}
          alt=""
          width={size.width}
          height={size.height}
          className="brand-lockup__img brand-lockup__img--light"
          priority={priority}
        />
      ) : null}
      {showDark ? (
        <Image
          src={SOURCES.dark[layout]}
          alt=""
          width={size.width}
          height={size.height}
          className="brand-lockup__img brand-lockup__img--dark"
          priority={priority && variant === "dark"}
        />
      ) : null}
    </span>
  );
}
