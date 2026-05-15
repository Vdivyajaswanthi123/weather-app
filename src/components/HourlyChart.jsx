import React, { useMemo } from 'react'
import { convertTemp } from '../utils/weatherCodes'

export function HourlyChart({ data, unit }) {
  if (!data) return null

  const { forecast } = data

  // Take next 12 hours starting from the current hour
  const nowHour = new Date(forecast.current.time).toISOString().slice(0, 13)
  const startIdx = Math.max(0, forecast.hourly.time.findIndex(t => t.startsWith(nowHour)))
  const hoursTaken = 12

  const points = useMemo(() => {
    return Array.from({ length: hoursTaken }, (_, i) => {
      const idx = startIdx + i
      return {
        time: forecast.hourly.time[idx],
        temp: convertTemp(forecast.hourly.temperature_2m[idx], unit),
        pop: forecast.hourly.precipitation_probability[idx] || 0
      }
    })
  }, [startIdx, unit, forecast])

  // Compute graph dimensions
  const W = 600, H = 160
  const padTop = 16, padBot = 16
  const temps = points.map(p => p.temp)
  const minT = Math.min(...temps)
  const maxT = Math.max(...temps)
  const range = maxT - minT || 1
  const yMin = Math.floor(minT / 5) * 5
  const yMax = Math.ceil(maxT / 5) * 5
  const yRange = yMax - yMin || 1

  // Convert each point to x/y in svg space
  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * W,
    y: padTop + (1 - (p.temp - yMin) / yRange) * (H - padTop - padBot),
    temp: p.temp,
    time: p.time,
    pop: p.pop
  }))

  // Smooth cubic-bezier path
  const linePath = useMemo(() => {
    if (coords.length < 2) return ''
    let d = `M ${coords[0].x} ${coords[0].y}`
    for (let i = 0; i < coords.length - 1; i++) {
      const c = coords[i]
      const n = coords[i + 1]
      const dx = (n.x - c.x) / 2
      d += ` C ${c.x + dx} ${c.y}, ${n.x - dx} ${n.y}, ${n.x} ${n.y}`
    }
    return d
  }, [coords])

  const areaPath = `${linePath} L ${W} ${H} L 0 ${H} Z`

  // Find peak temperature point for callout
  const peakIdx = temps.indexOf(maxT)
  const peakCoord = coords[peakIdx]
  const peakLabel = `${Math.round(maxT)}° · ${formatHour(points[peakIdx].time)}`

  // Format time helpers
  function formatHour(iso) {
    const d = new Date(iso)
    const h = d.getHours()
    if (h === 0) return '12a'
    if (h === 12) return 'noon'
    if (h < 12) return `${h}a`
    return `${h - 12}p`
  }

  // X-axis labels — show every other tick for clarity
  const xLabels = coords.map((c, i) => ({
    x: c.x,
    label: i === 0 ? 'now' : formatHour(c.time),
    show: i === 0 || i === peakIdx || i % 2 === 0,
    peak: i === peakIdx
  }))

  // Y-axis labels — top, mid, bottom
  const yLabels = [
    { y: padTop, value: Math.round(yMax) },
    { y: H / 2, value: Math.round((yMax + yMin) / 2) },
    { y: H - padBot, value: Math.round(yMin) }
  ]

  return (
    <section className="chapter" aria-label="Hourly forecast">
      <div className="section-head">
        <div>
          <div className="section-eyebrow">Chapter II</div>
          <h2 className="section-title">
            The next <span className="em">twelve</span> hours
          </h2>
        </div>
        <div className="section-meta">
          {formatHour(points[0].time)} → {formatHour(points[points.length - 1].time)}
        </div>
      </div>

      <div className="hourly-graph-wrap">
        <div className="hourly-y-axis">
          {yLabels.map(l => <span key={l.value}>{l.value}°</span>)}
        </div>

        <div className="hourly-graph">
          {/* Gridlines */}
          {yLabels.map(l => (
            <div
              key={l.value}
              className="hourly-gridline"
              style={{ top: `${(l.y / H) * 100}%`, borderTop: l.value === yLabels[1].value ? '1px dashed var(--border-faint)' : 'none' }}
            />
          ))}

          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="hourly-svg"
            role="img"
            aria-label="Temperature curve over the next 12 hours"
          >
            <defs>
              <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="curve-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--w-rain)" />
                <stop offset="50%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--w-sun)" />
              </linearGradient>
            </defs>

            <path d={areaPath} fill="url(#curve-fill)" />
            <path
              d={linePath}
              fill="none"
              stroke="url(#curve-stroke)"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Data point dots */}
            {coords.map((c, i) => (
              <circle
                key={i}
                cx={c.x}
                cy={c.y}
                r={i === peakIdx ? 5 : (i === 0 ? 4 : 3)}
                fill={i === peakIdx ? 'var(--accent)' : 'var(--bg-base)'}
                stroke={i === peakIdx ? 'var(--accent)' : 'var(--accent)'}
                strokeWidth={i === peakIdx ? 0 : 1.5}
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Peak vertical hint */}
            <line
              x1={peakCoord.x}
              y1={0}
              x2={peakCoord.x}
              y2={H}
              stroke="var(--accent)"
              strokeWidth="1"
              strokeDasharray="2,3"
              opacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Peak label */}
          <div
            className="hourly-peak-label"
            style={{
              left: `${(peakCoord.x / W) * 100}%`,
              top: `${Math.max(0, (peakCoord.y / H) * 100 - 18)}%`
            }}
          >
            {peakLabel}
          </div>
        </div>

        <div className="hourly-x-axis">
          {xLabels.filter(l => l.show).map((l, i) => (
            <span key={i} className={l.peak ? 'peak' : ''}>{l.label}</span>
          ))}
        </div>
      </div>

      {/* Precipitation bars */}
      <div className="precip-row">
        <div className="precip-label">Rain %</div>
        <div className="precip-bars">
          {coords.map((c, i) => (
            <div
              key={i}
              className="precip-bar"
              style={{
                height: `${Math.max(5, c.pop)}%`,
                opacity: 0.4 + (c.pop / 100) * 0.6
              }}
              title={`${formatHour(c.time)}: ${c.pop}% chance`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
