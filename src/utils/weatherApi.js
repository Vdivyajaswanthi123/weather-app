/**
 * Skycast — Weather API Service
 *
 * Composed of two free public APIs:
 *   • Zippopotam.us    — US zip code → lat/lon
 *   • Open-Meteo       — coordinates → weather forecast
 *
 * No API keys required.
 */

const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast'

export async function geocodeZip(zip) {
  const res = await fetch(`https://api.zippopotam.us/us/${zip}`)
  if (!res.ok) {
    if (res.status === 404) throw new Error(`Zip code ${zip} not found`)
    throw new Error('Geocoding failed')
  }
  const data = await res.json()
  const place = data.places?.[0]
  if (!place) throw new Error(`No location found for ${zip}`)

  return {
    zip,
    name: place['place name'],
    region: place['state abbreviation'],
    state: place.state,
    lat: parseFloat(place.latitude),
    lon: parseFloat(place.longitude)
  }
}

export async function fetchForecast(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'pressure_msl'
    ].join(','),
    hourly: [
      'temperature_2m',
      'weather_code',
      'precipitation_probability'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'uv_index_max',
      'sunrise',
      'sunset'
    ].join(','),
    timezone: 'auto',
    forecast_days: 7
  })

  const res = await fetch(`${FORECAST_BASE}?${params}`)
  if (!res.ok) throw new Error('Forecast fetch failed')
  return res.json()
}

export async function getWeatherForZip(zip) {
  const location = await geocodeZip(zip)
  const forecast = await fetchForecast(location.lat, location.lon)
  return { location, forecast, fetchedAt: Date.now() }
}
