import React from 'react'
import { WeatherIcon } from './WeatherIcon'
import { getWeatherInfo, convertTemp } from '../utils/weatherCodes'

function formatDay(isoDate, isToday) {
  if (isToday) return 'Today'
  const d = new Date(isoDate + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}

function precipClass(code) {
  if ([95, 96, 99].includes(code)) return 'storm'
  if ([71, 73, 75, 77, 85, 86, 56, 57, 66, 67].includes(code)) return 'snow'
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rain'
  return ''
}

function precipLabel(code, prob) {
  if ([95, 96, 99].includes(code)) return `${prob}% storm`
  if ([71, 73, 75, 77, 85, 86, 56, 57, 66, 67].includes(code)) return `${prob}% snow`
  return `${prob}% rain`
}

export function Almanac({ data, unit }) {
  if (!data) return null

  const { forecast } = data
  const daily = forecast.daily

  const days = daily.time.slice(0, 5).map((date, i) => ({
    date,
    code: daily.weather_code[i],
    high: convertTemp(daily.temperature_2m_max[i], unit),
    low: convertTemp(daily.temperature_2m_min[i], unit),
    prob: daily.precipitation_probability_max[i] || 0,
    isToday: i === 0
  }))

  // Compute global range for trend bars
  const allHighs = days.map(d => d.high)
  const allLows = days.map(d => d.low)
  const globalMax = Math.max(...allHighs)
  const globalMin = Math.min(...allLows)
  const globalRange = globalMax - globalMin || 1

  return (
    <section className="chapter" aria-label="Five-day forecast">
      <div className="section-head">
        <div>
          <div className="section-eyebrow">Chapter III</div>
          <h2 className="section-title">
            The week <span className="em">ahead</span>
          </h2>
        </div>
        <div className="section-meta">5-day outlook</div>
      </div>

      <div className="almanac-grid">
        {days.map(day => {
          const info = getWeatherInfo(day.code)
          const high = Math.round(day.high)
          const low = Math.round(day.low)
          return (
            <div key={day.date} className={`almanac-cell ${day.isToday ? 'today' : ''}`}>
              <div className="almanac-day">{formatDay(day.date, day.isToday)}</div>
              <div className="almanac-icon">
                <WeatherIcon type={info.icon} size={38} color={info.color} animate={false} />
              </div>
              <div className="almanac-temp">{high}°</div>
              <div className="almanac-low">/ {low}°</div>
              {day.prob > 0 && (
                <div className={`almanac-precip ${precipClass(day.code)}`}>
                  {precipLabel(day.code, day.prob)}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Trend bars beneath — visual rhythm of the week */}
      <div className="almanac-trend">
        {days.map(day => {
          const heightPct = ((day.high - globalMin) / globalRange) * 100
          return (
            <div key={day.date} className="trend-bar-wrap">
              <div className="trend-bar">
                <div
                  className="trend-bar-fill"
                  style={{ height: `${Math.max(20, heightPct)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
