# Skycast — Technical Documentation

## 1. Technology stack

### 1.1 Frontend
- **React 18.3** — UI library, function components with hooks
- **Vite 5** — build tool, dev server with HMR, fast bundling
- **Vanilla CSS** — custom design system using CSS custom properties (no Tailwind, no styled-components)
- **Inline SVG** — hand-crafted weather icons + the hourly chart

### 1.2 Typography
- **Fraunces** (Google Fonts) — editorial display serif with optical sizing and italic variants. Used for all headings, temperature readings, and emphatic copy.
- **Inter Tight** (Google Fonts) — body and UI text
- **JetBrains Mono** (Google Fonts) — numbers, labels, eyebrow text, metadata

### 1.3 External APIs
- **Open-Meteo** (`api.open-meteo.com`) — weather forecast data; free, no API key
- **Zippopotam.us** (`api.zippopotam.us`) — US zip code → coordinates; free, no API key

### 1.4 Browser APIs
- `localStorage` for persistence
- `fetch` for HTTP requests (no axios)

### 1.5 No backend
Skycast is a pure client-side SPA. All API calls happen directly from the browser. The deployment artifact is a static bundle.

---

## 2. API integration details

### 2.1 Zip code geocoding (Zippopotam.us)

Open-Meteo's geocoding endpoint accepts city names but not zip codes natively, so Zippopotam.us bridges the gap.

**Endpoint:**
```
GET https://api.zippopotam.us/us/{zip}
```

**Example response (zip 10001):**
```json
{
  "post code": "10001",
  "country": "United States",
  "places": [{
    "place name": "New York",
    "longitude": "-73.9967",
    "state": "New York",
    "state abbreviation": "NY",
    "latitude": "40.7484"
  }]
}
```

Errors:
- 404 → "Zip code not found" (user-facing)
- Anything else → generic "Geocoding failed"

### 2.2 Weather forecast (Open-Meteo)

**Endpoint:**
```
GET https://api.open-meteo.com/v1/forecast
```

**Query parameters used:**

| Parameter | Value | Purpose |
|-----------|-------|---------|
| `latitude`, `longitude` | from geocoding | Location |
| `current` | `temperature_2m, relative_humidity_2m, apparent_temperature, is_day, weather_code, wind_speed_10m, wind_direction_10m, pressure_msl` | Current conditions for hero |
| `hourly` | `temperature_2m, weather_code, precipitation_probability` | Drives the 12-hour chart |
| `daily` | `weather_code, temperature_2m_max, temperature_2m_min, precipitation_probability_max, uv_index_max, sunrise, sunset` | Drives the 5-day almanac |
| `timezone` | `auto` | Resolves timezone from coordinates |
| `forecast_days` | `7` | Buffer beyond the displayed 5 days |

**Units strategy:** The app always requests metric (Celsius, km/h) and converts client-side. This means switching °F ↔ °C never triggers a re-fetch.

**Weather codes:** Open-Meteo uses WMO standard codes (0 = clear, 95 = thunderstorm, etc.). The full mapping is in `src/utils/weatherCodes.js` along with editorial poetic labels (e.g. code 61 → "Soft rain over the city.").

### 2.3 Caching
No explicit caching layer. Each fetch is fresh on app load. Open-Meteo's free tier permits up to ~10,000 calls per day per IP, which is more than sufficient. A future enhancement could add a 10-minute stale-while-revalidate layer keyed by zip code.

---

## 3. Architecture overview

### 3.1 Folder structure

```
skycast/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Masthead.jsx        # Brand, live indicator, toggles
│   │   ├── Hero.jsx            # Featured station with atmospheric backdrop
│   │   ├── ZipInput.jsx        # Add-zip input + counter
│   │   ├── StationsGrid.jsx    # All tracked stations (cards)
│   │   ├── HourlyChart.jsx     # 12-hour SVG curve graph
│   │   ├── Almanac.jsx         # 5-day forecast
│   │   ├── Colophon.jsx        # Editorial footer
│   │   ├── EmptyState.jsx      # First-time experience
│   │   └── WeatherIcon.jsx     # Inline SVG icon set
│   ├── hooks/
│   │   └── useLocalStorage.js  # Persistent state hook
│   ├── utils/
│   │   ├── weatherApi.js       # Open-Meteo + Zippopotam fetch logic
│   │   └── weatherCodes.js     # WMO map, unit conversion, editorial copy
│   ├── styles/
│   │   └── global.css          # Editorial dark design system
│   ├── App.jsx                 # Root component (state orchestration)
│   └── main.jsx                # React entry point
├── docs/
│   ├── FUNCTIONAL.md
│   └── TECHNICAL.md
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### 3.2 Data flow

```
┌─────────────────────────────────────────────────────────────┐
│                       App.jsx                                │
│  State:                                                      │
│   • savedZips  (string[])  — localStorage 'skycast.zips'    │
│   • weatherData  (object)  — keyed by zip, in-memory        │
│   • activeZip  (string)    — currently featured             │
│   • unit, theme            — localStorage prefs             │
│                                                              │
│  Methods:                                                    │
│   • fetchWeather(zip) — calls weatherApi.getWeatherForZip   │
│   • handleAdd(zip)    — validates, fetches, persists        │
│   • handleRemove(zip) — removes from storage and state      │
└─────────────────────────────────────────────────────────────┘
       │             │              │              │
       ▼             ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────────┐  ┌──────────┐
│ Masthead │  │   Hero   │  │StationsGrid  │  │HourlyChart│
│          │  │ (active) │  │  (all zips)  │  │  Almanac  │
└──────────┘  └──────────┘  └──────────────┘  └──────────┘
                                  │
                                  ▼
                       ┌──────────────────┐
                       │  weatherApi.js   │
                       │ getWeatherForZip │
                       └──────────────────┘
                                  │
                ┌─────────────────┴─────────────────┐
                ▼                                   ▼
       ┌────────────────┐                  ┌────────────────┐
       │  Zippopotam    │                  │   Open-Meteo   │
       │  (geocoding)   │                  │   (forecast)   │
       └────────────────┘                  └────────────────┘
```

### 3.3 State management
No external state library is used. React's built-in `useState` plus a custom `useLocalStorage` hook are sufficient because:
- The state tree is shallow (5 top-level values)
- All cross-component sharing flows through `App.jsx` as the single owner
- Persistence is handled inside the hook via `useEffect`

### 3.4 localStorage keys

| Key | Type | Purpose |
|-----|------|---------|
| `skycast.zips` | `string[]` | Ordered list of saved zip codes |
| `skycast.unit` | `'F' \| 'C'` | Temperature unit preference |
| `skycast.theme` | `'dark' \| 'light'` | UI theme preference |

### 3.5 Design system

The aesthetic is **Editorial Dark** — a magazine-inspired interface with refined typography and warm atmospheric accents. Styling is entirely built on CSS custom properties.

**Background tokens** — `--bg-base`, `--bg-elevated`, `--bg-card`, `--bg-card-active`, `--bg-deep`

**Ink tokens** — `--ink-primary`, `--ink-secondary`, `--ink-tertiary`, `--ink-faint`

**Accent** — `--accent` (warm amber #f4a261 in dark, burnt orange #c2410c in light), plus `--accent-glow` for radial halos

**Weather palette** — semantic per-condition colors: `--w-sun`, `--w-clear`, `--w-cloud`, `--w-rain`, `--w-storm`, `--w-snow`, `--w-mist`

**Typography** — three families working together:
- `--font-display` (Fraunces) — headings, temperatures, editorial moments
- `--font-body` (Inter Tight) — body, UI text
- `--font-mono` (JetBrains Mono) — numbers, labels, eyebrow text

**Visual flourishes**
- Grain texture overlay (SVG turbulence noise, ~6% opacity)
- Pulsing sun radial gradient in the hero backdrop
- Animated brand mark with glowing accent dot
- Decorative star particles in the hero
- Live status dot with pulsing animation
- Staggered card entrance animations

Theme switching toggles the `data-theme` attribute on `<html>`, re-resolving all variables with a 0.4s transition.

### 3.6 The hourly chart
Built from scratch using inline SVG. Key technical notes:
- Temperature points are converted from API data and mapped to SVG coordinate space
- A smooth path is drawn using cubic-bezier control points (calculated as midpoints between adjacent data points)
- Two paths render: a filled area beneath, and the line on top
- The line uses a linear gradient stroke (`<linearGradient id="curve-stroke">`)
- Data point dots are styled differently for the peak temperature and the "now" position
- The peak label is an absolutely positioned HTML element, not part of the SVG, so it can use the host's typography stack

### 3.7 Performance considerations
- Fonts are preconnected in the HTML head to reduce first-paint latency
- Each station fetches independently and in parallel
- Switching units never re-fetches — conversion is client-side
- All animations use CSS transforms/opacity (compositor-friendly)
- The hourly chart memoizes its derived coordinates via `useMemo`

### 3.8 Browser support
Targets evergreen browsers from the last 2 years (Chrome, Firefox, Safari, Edge). Required features: ES modules, CSS custom properties, `fetch`, `localStorage`, modern flexbox/grid.

### 3.9 Deployment
```bash
npm run build
# → produces dist/ with hashed assets
```

The `dist/` folder is a static bundle deployable to any static host (Vercel, Netlify, GitHub Pages, S3, Cloudflare Pages). No server runtime needed.
