// A kolam-style dot pattern (pulli): dots in a diamond, with rings that pop in on page load.
const GAP = 40;

const dots = [];
for (let row = -4; row <= 4; row++) {
  const count = 9 - 2 * Math.abs(row);
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * GAP;
    const y = row * GAP;
    dots.push({
      x,
      y,
      ring: (i + Math.abs(row)) % 2 === 0,
      delay: 500 + ((Math.abs(x) + Math.abs(y)) / GAP) * 90,
    });
  }
}

export default function KolamGrid() {
  return (
    <svg viewBox="-210 -210 420 420" className="mx-auto h-auto w-full max-w-md" aria-hidden="true">
      <path
        d="M0 -195 L195 0 L0 195 L-195 0 Z"
        className="fill-surface stroke-line"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x} cy={d.y} r="4.5" className="fill-brand" />
          {d.ring && (
            <circle
              cx={d.x}
              cy={d.y}
              r="15"
              fill="none"
              strokeWidth="3"
              className="ring stroke-accent"
              style={{ "--d": `${d.delay}ms` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
