import React from 'react'

export function Masthead({ unit, onUnitChange, theme, onThemeToggle, stationCount }) {
  // Roman numerals for the issue tag — purely editorial flourish
  const year = new Date().getFullYear()
  const roman = (() => {
    // 2026 → MMXXVI
    const map = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],
                 [50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]
    let n = year, out = ''
    for (const [v, s] of map) while (n >= v) { out += s; n -= v }
    return out
  })()

  return (
    <header className="masthead">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true" />
        <div className="brand-text">
          <div className="brand-name">Skycast</div>
          <div className="brand-tag">Est. {roman} · Issue 01</div>
        </div>
      </div>

      <div className="masthead-actions">
        <div className="live-indicator" aria-live="polite">
          <span className="live-dot" />
          Live · {stationCount} {stationCount === 1 ? 'station' : 'stations'}
        </div>

        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            className={unit === 'C' ? 'active' : ''}
            onClick={() => onUnitChange('C')}
            aria-pressed={unit === 'C'}
          >°C</button>
          <button
            className={unit === 'F' ? 'active' : ''}
            onClick={() => onUnitChange('F')}
            aria-pressed={unit === 'F'}
          >°F</button>
        </div>

        <button
          className="theme-toggle"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <line x1="12" y1="2" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="22" />
              <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
              <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
              <line x1="2" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
              <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
