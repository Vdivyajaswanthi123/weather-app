import React from 'react'
import {
  getWeatherInfo, getLede,
  convertTemp, convertWind, windUnit, windDirection, uvDescription
} from '../utils/weatherCodes'

export function Hero({ data, unit }) {
  if (!data) {
    // Loading skeleton hero
    return (
      <section className="hero">
        <div className="hero-backdrop">
          <div className="hero-sun" />
          <div className="hero-horizon" />
        </div>
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">Loading featured station</div>
            <h1 className="hero-title">A quiet sky.</h1>
          </div>
        </div>
      </section>
    )
  }

  const { location, forecast } = data
  const current = forecast.current
  const info = getWeatherInfo(current.weather_code)
  const temp = Math.round(convertTemp(current.temperature_2m, unit))
  const feels = Math.round(convertTemp(current.apparent_temperature, unit))
  const high = Math.round(convertTemp(forecast.daily.temperature_2m_max[0], unit))
  const low = Math.round(convertTemp(forecast.daily.temperature_2m_min[0], unit))
  const wind = Math.round(convertWind(current.wind_speed_10m, unit))
  const lede = getLede(current.weather_code, temp, feels)

  // Split poetic title into two lines for typographic drama
  const titleWords = info.poetic.split(' ')
  const splitAt = Math.ceil(titleWords.length / 2)
  const titleLine1 = titleWords.slice(0, splitAt).join(' ')
  const titleLine2 = titleWords.slice(splitAt).join(' ')

  const uvIdx = forecast.daily.uv_index_max?.[0]
  const uvLabel = uvDescription(uvIdx)

  return (
    <section className="hero" aria-label={`Featured location: ${location.name}`}>
      <div className="hero-backdrop">
        <div className="hero-sun" />
        {/* Decorative stars — purely atmospheric */}
        <div className="hero-star" style={{ top: 30, left: '18%', width: 2, height: 2, boxShadow: '0 0 4px currentColor' }} />
        <div className="hero-star" style={{ top: 60, left: '35%', width: 1.5, height: 1.5, opacity: 0.7 }} />
        <div className="hero-star" style={{ top: 90, left: '12%', width: 1, height: 1, opacity: 0.5 }} />
        <div className="hero-star" style={{ top: 45, left: '28%', width: 1, height: 1, opacity: 0.6 }} />
        <div className="hero-horizon" />
      </div>

      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow">Featured · Station No. 1</div>
          <div className="hero-zip">{location.zip} — {location.name}, {location.region}</div>

          <h1 className="hero-title">
            {titleLine1}<br />
            <span className="em">{titleLine2}</span>
          </h1>

          <p className="hero-lede">{lede}</p>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <div className="hero-meta-label">Humidity</div>
              <div className="hero-meta-value">
                {current.relative_humidity_2m}<span className="hero-meta-unit">%</span>
              </div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-label">Wind</div>
              <div className="hero-meta-value">
                {wind}<span className="hero-meta-unit">{windUnit(unit)}</span>
                <span className="hero-meta-dir">{windDirection(current.wind_direction_10m)}</span>
              </div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-label">Pressure</div>
              <div className="hero-meta-value">
                {Math.round(current.pressure_msl)}<span className="hero-meta-unit">hPa</span>
              </div>
            </div>
            {uvIdx != null && (
              <div className="hero-meta-item">
                <div className="hero-meta-label">UV index</div>
                <div className="hero-meta-value">
                  {Math.round(uvIdx)}<span className="hero-meta-unit">{uvLabel}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-now">Currently</div>
          <div className="hero-temp">
            {temp}<span className="hero-temp-unit">°{unit.toLowerCase()}</span>
          </div>
          <div className="hero-feels">
            Feels like {feels}° · H {high}° / L {low}°
          </div>
        </div>
      </div>
    </section>
  )
}
