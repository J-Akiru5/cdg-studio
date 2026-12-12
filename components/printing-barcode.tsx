export default function PrintingBarcode({
  className,
}: {
  className?: string;
}) {
  const bars = [
    2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1,
    4, 2, 1, 3, 1, 2,
  ];
  const total = bars.reduce(
    (width, bar, index) => width + bar + (index % 2 === 0 ? 2 : 1),
    0,
  );
  let x = 0;

  return (
    <svg
      viewBox={`0 0 ${total} 32`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {bars.map((width, index) => {
        const rect = (
          <rect
            key={`${width}-${index}`}
            x={x}
            y={0}
            width={width}
            height={32}
            fill="currentColor"
          />
        );
        x += width + (index % 2 === 0 ? 2 : 1);
        return rect;
      })}
    </svg>
  );
}
