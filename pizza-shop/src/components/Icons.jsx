// Small hand-drawn-style line icons, drawn with SVG.
// They use `currentColor`, so they take the colour of the text around them.
const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function SliceIcon({ size = 40 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6 10c11-5 25-5 36 0L24 44z" />
      <path d="M8 15c10-4 22-4 32 0" />
      <circle cx="20" cy="22" r="3" />
      <circle cx="29" cy="25" r="2.5" />
      <circle cx="24" cy="33" r="2.5" />
    </svg>
  )
}

export function LeafIcon({ size = 40 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M8 40C8 20 20 8 42 6c-2 22-14 34-34 34z" />
      <path d="M8 40 30 18" />
      <path d="M18 30h8M22 26v-7" />
    </svg>
  )
}

export function FlameIcon({ size = 40 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M24 44c-9 0-15-6-15-14 0-9 8-13 8-22 5 3 7 7 7 11 2-2 3-5 3-8 7 5 12 12 12 19 0 8-6 14-15 14z" />
      <path d="M24 44c-4 0-6-3-6-6 0-4 4-6 4-10 4 3 8 6 8 10 0 3-2 6-6 6z" />
    </svg>
  )
}

export function ScooterIcon({ size = 40 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="11" cy="36" r="5" />
      <circle cx="37" cy="36" r="5" />
      <path d="M16 36h14l5-14h-8M35 22l-3-8h-4" />
      <path d="M6 18h14v10H6z" />
    </svg>
  )
}

// A little 2-row checkerboard, like the one on a pizzeria tablecloth.
export function CheckerIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 24" width={size * 1.6} height={size * 0.8} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={i * 8} y={i % 2 ? 12 : 0} width="8" height="12" fill="currentColor" />
      ))}
    </svg>
  )
}
