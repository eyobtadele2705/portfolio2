// Fine-line rosette, the kind engraved on banknotes to make them hard to copy.
// One closed wave is drawn once and repeated at small rotations.

function wave(radius: number, amplitude: number, petals: number) {
  const steps = petals * 16
  let d = ""
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const r = radius + amplitude * Math.sin(petals * t)
    d += `${i ? "L" : "M"}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`
  }
  return d + "Z"
}

const rings = [
  { id: "outer", d: wave(222, 26, 12), petals: 12, copies: 14, className: "stroke-ink" },
  { id: "middle", d: wave(184, 24, 9), petals: 9, copies: 12, className: "stroke-plum" },
  { id: "inner", d: wave(156, 12, 18), petals: 18, copies: 8, className: "stroke-ink" },
]

export function Guilloche({ className }: { className?: string }) {
  return (
    <svg viewBox="-250 -250 500 500" className={className} aria-hidden="true" fill="none" strokeWidth={0.7}>
      {rings.map((ring) => (
        <g key={ring.id} className={ring.className}>
          {Array.from({ length: ring.copies }, (_, i) => (
            <path key={i} d={ring.d} transform={`rotate(${((360 / ring.petals) * i) / ring.copies})`} />
          ))}
        </g>
      ))}
    </svg>
  )
}
