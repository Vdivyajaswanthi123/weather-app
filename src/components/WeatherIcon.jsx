import React from 'react'

/**
 * Editorial weather icons — thin line work with personality.
 * Used throughout Skycast.
 */

export function WeatherIcon({ type, size = 32, color = 'currentColor', animate = true }) {
  const s = size
  const stroke = Math.max(1.2, size / 22)

  const baseProps = {
    width: s,
    height: s,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: color,
    strokeWidth: stroke,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  }

  switch (type) {
    case 'sun':
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="5" fill={color} fillOpacity="0.2" />
          <circle cx="16" cy="16" r="5" />
          {[0,1,2,3,4,5,6,7].map(i => {
            const a = (i * Math.PI) / 4
            const x1 = 16 + Math.cos(a) * 8.5
            const y1 = 16 + Math.sin(a) * 8.5
            const x2 = 16 + Math.cos(a) * 11.5
            const y2 = 16 + Math.sin(a) * 11.5
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                style={animate ? { transformOrigin: '16px 16px', animation: 'sunRays 30s linear infinite' } : undefined}
              />
            )
          })}
        </svg>
      )

    case 'cloud':
      return (
        <svg {...baseProps}>
          <path d="M8 22 Q4 22 4 18 Q4 14 8 14 Q9 10 14 10 Q19 10 20 14 Q24 14 24 18 Q24 22 20 22 Z" fill={color} fillOpacity="0.15" />
          <path d="M8 22 Q4 22 4 18 Q4 14 8 14 Q9 10 14 10 Q19 10 20 14 Q24 14 24 18 Q24 22 20 22 Z" />
        </svg>
      )

    case 'cloud-sun':
      return (
        <svg {...baseProps}>
          <circle cx="11" cy="11" r="3.5" fill={color} fillOpacity="0.25" />
          <circle cx="11" cy="11" r="3.5" />
          {[0,1,2,3].map(i => {
            const a = (i * Math.PI) / 2 + Math.PI / 4
            const x1 = 11 + Math.cos(a) * 5.5
            const y1 = 11 + Math.sin(a) * 5.5
            const x2 = 11 + Math.cos(a) * 7.5
            const y2 = 11 + Math.sin(a) * 7.5
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
          <path d="M11 25 Q7 25 7 22 Q7 19 10 19 Q11 16 15 16 Q19 16 20 19 Q23 19 23 22 Q23 25 20 25 Z" fill={color} fillOpacity="0.15" />
          <path d="M11 25 Q7 25 7 22 Q7 19 10 19 Q11 16 15 16 Q19 16 20 19 Q23 19 23 22 Q23 25 20 25 Z" />
        </svg>
      )

    case 'rain':
      return (
        <svg {...baseProps}>
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" fill={color} fillOpacity="0.15" />
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" />
          <line x1="10" y1="22" x2="9" y2="26" style={animate ? { animation: 'rainDrop 1.4s ease-in infinite' } : undefined} />
          <line x1="15" y1="22" x2="14" y2="27" style={animate ? { animation: 'rainDrop 1.4s ease-in infinite 0.3s' } : undefined} />
          <line x1="20" y1="22" x2="19" y2="26" style={animate ? { animation: 'rainDrop 1.4s ease-in infinite 0.6s' } : undefined} />
        </svg>
      )

    case 'drizzle':
      return (
        <svg {...baseProps}>
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" fill={color} fillOpacity="0.15" />
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" />
          <circle cx="10" cy="24" r="0.9" fill={color} />
          <circle cx="14" cy="26" r="0.9" fill={color} />
          <circle cx="18" cy="24" r="0.9" fill={color} />
          <circle cx="22" cy="26" r="0.9" fill={color} />
        </svg>
      )

    case 'snow':
      return (
        <svg {...baseProps}>
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" fill={color} fillOpacity="0.15" />
          <path d="M8 18 Q4 18 4 14 Q4 11 8 11 Q9 7 14 7 Q19 7 20 11 Q24 11 24 14 Q24 18 20 18 Z" />
          <g strokeWidth={stroke * 0.85}>
            <line x1="10" y1="22" x2="10" y2="26" />
            <line x1="8.5" y1="24" x2="11.5" y2="24" />
            <line x1="15" y1="23" x2="15" y2="27" />
            <line x1="13.5" y1="25" x2="16.5" y2="25" />
            <line x1="20" y1="22" x2="20" y2="26" />
            <line x1="18.5" y1="24" x2="21.5" y2="24" />
          </g>
        </svg>
      )

    case 'storm':
      return (
        <svg {...baseProps}>
          <path d="M8 16 Q4 16 4 12 Q4 9 8 9 Q9 5 14 5 Q19 5 20 9 Q24 9 24 12 Q24 16 20 16 Z" fill={color} fillOpacity="0.15" />
          <path d="M8 16 Q4 16 4 12 Q4 9 8 9 Q9 5 14 5 Q19 5 20 9 Q24 9 24 12 Q24 16 20 16 Z" />
          <path
            d="M15 18 L11 24 L15 24 L13 28"
            fill={color}
            fillOpacity="0.35"
            style={animate ? { animation: 'lightning 3s ease infinite' } : undefined}
          />
        </svg>
      )

    case 'fog':
      return (
        <svg {...baseProps}>
          <path d="M8 16 Q4 16 4 12 Q4 9 8 9 Q9 5 14 5 Q19 5 20 9 Q24 9 24 12 Q24 16 20 16 Z" fill={color} fillOpacity="0.12" />
          <path d="M8 16 Q4 16 4 12 Q4 9 8 9 Q9 5 14 5 Q19 5 20 9 Q24 9 24 12 Q24 16 20 16 Z" />
          <line x1="5" y1="20" x2="22" y2="20" opacity="0.55" />
          <line x1="7" y1="24" x2="25" y2="24" opacity="0.45" />
          <line x1="5" y1="28" x2="20" y2="28" opacity="0.3" />
        </svg>
      )

    default:
      return <svg {...baseProps}><circle cx="16" cy="16" r="10" /></svg>
  }
}

// Inject keyframes once
if (typeof document !== 'undefined' && !document.getElementById('skycast-icon-keyframes')) {
  const style = document.createElement('style')
  style.id = 'skycast-icon-keyframes'
  style.textContent = `
    @keyframes sunRays { to { transform: rotate(360deg); } }
    @keyframes rainDrop {
      0%, 100% { opacity: 0; transform: translateY(-3px); }
      50% { opacity: 1; transform: translateY(0); }
    }
    @keyframes lightning {
      0%, 88%, 100% { opacity: 0.25; }
      92% { opacity: 1; }
      95% { opacity: 0.4; }
    }
  `
  document.head.appendChild(style)
}
