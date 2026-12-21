// Crisp zero-dependency inline SVG route preview for compact cards (light/dark aware).
export default function MiniRouteMap({ path = [], fountains = [], className = 'size-16' }) {
  if (path.length < 2) return null

  const lats = path.map((p) => p[0])
  const lngs = path.map((p) => p[1])
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const span = Math.max(maxLat - minLat, maxLng - minLng) || 1
  const pad = 12
  const size = 100
  const scale = (size - pad * 2) / span
  const ox = (size - (maxLng - minLng) * scale) / 2
  const oy = (size - (maxLat - minLat) * scale) / 2

  const project = ([lat, lng]) => [ox + (lng - minLng) * scale, oy + (maxLat - lat) * scale]
  const points = path.map((p) => project(p).map((n) => n.toFixed(1)).join(',')).join(' ')
  const start = project(path[0])

  return (
    <div
      aria-hidden="true"
      className={`shrink-0 overflow-hidden rounded-xl border border-base-300/70 bg-base-200 p-0.5 text-base-content ${className}`}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {fountains.map((f, i) => {
          const [cx, cy] = project(f)
          return <circle key={i} cx={cx} cy={cy} r="5" className="fill-base-100 stroke-current" strokeWidth="3" />
        })}
        <circle cx={start[0]} cy={start[1]} r="6" fill="currentColor" />
      </svg>
    </div>
  )
}
