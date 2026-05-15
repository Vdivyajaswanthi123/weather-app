import React from 'react'
import { WeatherIcon } from './WeatherIcon'
import { getWeatherInfo, convertTemp } from '../utils/weatherCodes'

function StationCard({ data, unit, num, isActive, onSelect, onRemove }) {
  if (!data) {
    return (
      <div className="station-loading" aria-busy="true">
        <div className="skel" style={{ height: 12, width: 60, marginBottom: 8 }} />
        <div className="skel" style={{ height: 22, width: '70%', marginBottom: 14 }} />
        <div className="skel" style={{ height: 44, width: '50%' }} />
      </div>
    )
  }

  const { location, forecast } = data
  const current = forecast.current
  const info = getWeatherInfo(current.weather_code)
  const temp = Math.round(convertTemp(current.temperature_2m, unit))

  return (
    <article
      className={`station-card ${isActive ? 'active' : ''}`}
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      <button
        className="station-remove"
        onClick={(e) => { e.stopPropagation(); onRemove() }}
        aria-label={`Remove ${location.zip}`}
      >
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="2" y1="2" x2="10" y2="10" />
          <line x1="10" y1="2" x2="2" y2="10" />
        </svg>
      </button>

      <div className="station-num">
        № {String(num).padStart(2, '0')} {isActive && '· ACTIVE'}
      </div>

      <div className="station-head">
        <div>
          <div className="station-name">{location.name}</div>
          <div className="station-zip">{location.zip} · {location.region}</div>
        </div>
        <WeatherIcon type={info.icon} size={30} color={info.color} animate={isActive} />
      </div>

      <div className="station-temp">
        {temp}<span className="station-temp-unit">°{unit.toLowerCase()}</span>
      </div>
      <div className="station-cond">{info.label}</div>
    </article>
  )
}

export function StationsGrid({ savedZips, weatherData, unit, activeZip, onSelect, onRemove }) {
  return (
    <section className="stations-section" aria-label="Tracked weather stations">
      <div className="section-head">
        <div>
          <div className="section-eyebrow">Chapter I</div>
          <h2 className="section-title">
            Tracked stations
            <span className="em"> · {String(savedZips.length).padStart(2, '0')}</span>
          </h2>
        </div>
        <div className="section-meta">Tap any station to feature</div>
      </div>

      <div className="stations-grid">
        {savedZips.map((zip, i) => (
          <StationCard
            key={zip}
            data={weatherData[zip]}
            unit={unit}
            num={i + 1}
            isActive={zip === activeZip}
            onSelect={() => onSelect(zip)}
            onRemove={() => onRemove(zip)}
          />
        ))}
      </div>
    </section>
  )
}
