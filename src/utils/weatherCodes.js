// WMO weather codes — Open-Meteo standard
// Each entry maps to icon type, label, color, and a poetic editorial title

export const weatherCodes = {
  0:  { label: 'Clear sky',          poetic: 'Clear skies above.',         icon: 'sun',       color: 'var(--w-sun)'   },
  1:  { label: 'Mainly clear',       poetic: 'A nearly cloudless day.',    icon: 'sun',       color: 'var(--w-sun)'   },
  2:  { label: 'Partly cloudy',      poetic: 'Sun through scattered cloud.', icon: 'cloud-sun', color: 'var(--w-clear)' },
  3:  { label: 'Overcast',           poetic: 'A quiet, grey horizon.',     icon: 'cloud',     color: 'var(--w-cloud)' },
  45: { label: 'Foggy',              poetic: 'A soft veil over the city.', icon: 'fog',       color: 'var(--w-mist)'  },
  48: { label: 'Rime fog',           poetic: 'Frost clinging to the air.', icon: 'fog',       color: 'var(--w-mist)'  },
  51: { label: 'Light drizzle',      poetic: 'A whisper of rain.',         icon: 'drizzle',   color: 'var(--w-rain)'  },
  53: { label: 'Moderate drizzle',   poetic: 'Steady drizzle.',            icon: 'drizzle',   color: 'var(--w-rain)'  },
  55: { label: 'Dense drizzle',      poetic: 'Heavy drizzle settles in.',  icon: 'drizzle',   color: 'var(--w-rain)'  },
  56: { label: 'Light freezing drizzle', poetic: 'Icy drizzle.',           icon: 'drizzle',   color: 'var(--w-snow)'  },
  57: { label: 'Freezing drizzle',   poetic: 'Freezing rain ahead.',       icon: 'drizzle',   color: 'var(--w-snow)'  },
  61: { label: 'Light rain',         poetic: 'Soft rain over the city.',   icon: 'rain',      color: 'var(--w-rain)'  },
  63: { label: 'Moderate rain',      poetic: 'Steady rain.',               icon: 'rain',      color: 'var(--w-rain)'  },
  65: { label: 'Heavy rain',         poetic: 'A heavy downpour.',          icon: 'rain',      color: 'var(--w-rain)'  },
  66: { label: 'Freezing rain',      poetic: 'Freezing rain falls.',       icon: 'rain',      color: 'var(--w-snow)'  },
  67: { label: 'Heavy freezing rain',poetic: 'Heavy freezing rain.',       icon: 'rain',      color: 'var(--w-snow)'  },
  71: { label: 'Light snow',         poetic: 'Snowflakes drifting down.',  icon: 'snow',      color: 'var(--w-snow)'  },
  73: { label: 'Moderate snow',      poetic: 'A steady snowfall.',         icon: 'snow',      color: 'var(--w-snow)'  },
  75: { label: 'Heavy snow',         poetic: 'A blanket of snow.',         icon: 'snow',      color: 'var(--w-snow)'  },
  77: { label: 'Snow grains',        poetic: 'Fine snow grains.',          icon: 'snow',      color: 'var(--w-snow)'  },
  80: { label: 'Light showers',      poetic: 'Passing showers.',           icon: 'rain',      color: 'var(--w-rain)'  },
  81: { label: 'Moderate showers',   poetic: 'Bursts of rain.',            icon: 'rain',      color: 'var(--w-rain)'  },
  82: { label: 'Violent showers',    poetic: 'Heavy bursts of rain.',      icon: 'rain',      color: 'var(--w-rain)'  },
  85: { label: 'Light snow showers', poetic: 'Snow showers passing.',      icon: 'snow',      color: 'var(--w-snow)'  },
  86: { label: 'Heavy snow showers', poetic: 'Heavy snow showers.',        icon: 'snow',      color: 'var(--w-snow)'  },
  95: { label: 'Thunderstorm',       poetic: 'A storm gathering overhead.',icon: 'storm',     color: 'var(--w-storm)' },
  96: { label: 'Storm with hail',    poetic: 'Storm with hail.',           icon: 'storm',     color: 'var(--w-storm)' },
  99: { label: 'Heavy hailstorm',    poetic: 'A heavy hailstorm.',         icon: 'storm',     color: 'var(--w-storm)' }
}

export function getWeatherInfo(code) {
  return weatherCodes[code] || {
    label: 'Unknown', poetic: 'A quiet sky.', icon: 'cloud', color: 'var(--w-cloud)'
  }
}

// Editorial lede — a short atmospheric paragraph based on conditions
export function getLede(code, temp, feelsLike) {
  const cold = temp < 40
  const cool = temp >= 40 && temp < 60
  const warm = temp >= 60 && temp < 80
  const hot = temp >= 80
  const feelsDiff = Math.abs(temp - feelsLike) > 3

  // condition-driven openers
  if ([95, 96, 99].includes(code)) return 'A storm is gathering. Stay close to shelter as the system passes through.'
  if ([71, 73, 75, 85, 86].includes(code)) return 'Snow is falling steadily. Streets will turn quiet beneath a soft white cover.'
  if ([61, 63, 65, 80, 81, 82].includes(code)) {
    if (cold) return 'Cold rain over the streets. A day to stay indoors with something warm.'
    return 'A grey calm with steady rain. Temperatures holding in the comfortable range.'
  }
  if ([51, 53, 55].includes(code)) return 'A light drizzle drifts down. The kind of weather meant for window-watching.'
  if ([45, 48].includes(code)) return 'Fog softens every edge of the horizon. Visibility limited, the world close.'
  if ([0, 1].includes(code)) {
    if (hot) return 'A bright, hot sky. Find shade where you can; hydrate often.'
    if (warm) return 'Clear skies and warm light. A near-perfect day to be outside.'
    if (cool) return 'Crisp clear skies. The kind of air that feels alive.'
    return 'Cold but cloudless. Bright sun against winter air.'
  }
  if ([2, 3].includes(code)) {
    if (feelsDiff) return 'Overcast skies. The reading at the thermometer doesn’t quite match what you’ll feel outside.'
    return 'A grey day with even, diffused light. Calm and contemplative.'
  }
  return 'A quiet sky. Steady conditions across the day.'
}

// ──────────────────────────────────────────────
// Conversion helpers
// ──────────────────────────────────────────────

export function convertTemp(celsius, unit) {
  if (unit === 'F') return celsius * 9 / 5 + 32
  return celsius
}

export function convertWind(kmh, unit) {
  if (unit === 'F') return kmh * 0.621371
  return kmh
}

export function windUnit(unit) {
  return unit === 'F' ? 'mph' : 'km/h'
}

// Wind direction degree → compass label
export function windDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const idx = Math.round(deg / 45) % 8
  return dirs[idx]
}

// UV index → description
export function uvDescription(uv) {
  if (uv == null) return 'low'
  if (uv < 3) return 'low'
  if (uv < 6) return 'moderate'
  if (uv < 8) return 'high'
  if (uv < 11) return 'very high'
  return 'extreme'
}
