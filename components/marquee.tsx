const words = [
  "Architecture",
  "Technical documentation",
  "Large-format print",
  "Design detail",
];

function Half({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee-half" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span className="marquee-word" key={word}>
          {word}
          <span className="star" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee"
      role="img"
      aria-label="Architecture, technical documentation, large-format print, design detail"
    >
      <div className="marquee-track">
        <Half />
        <Half hidden />
      </div>
    </div>
  );
}
