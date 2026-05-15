# Skycast — Functional Documentation

## 1. Application features

### 1.1 Multi-location tracking
Users can add up to 5 US zip codes ("stations" in Skycast terminology). Each zip is validated as a 5-digit number, geocoded to a city/state, and persisted across sessions. Duplicate entries are rejected, and the 5-station limit is enforced both at the UI level and via validation messaging.

### 1.2 Featured hero
The selected station occupies a dramatic full-width hero section at the top of the page. The hero displays:
- A poetic editorial headline ("Soft rain *over the city*") drawn from the weather condition
- Station number, zip code, city, and state
- A short atmospheric paragraph describing the conditions
- A massive temperature reading (180–220px display type) with italic unit indicator
- Detailed meta row: humidity, wind speed + direction, atmospheric pressure, UV index
- Atmospheric backdrop with glowing sun, stars, and horizon line

### 1.3 Station cards
Below the hero, a grid of compact cards shows every tracked station with:
- Numbered references (№ 01, № 02, etc.)
- City name in serif display type
- Zip code and state abbreviation
- Current temperature
- Weather condition icon (animated for the active station)
- Condition label

Cards are clickable to feature any station in the hero. The active card has a glow effect, accent border, and "· ACTIVE" annotation.

### 1.4 Chapter II — hourly chart
A 12-hour temperature curve graph featuring:
- Y-axis with temperature gridlines
- Smooth cubic-bezier curve with gradient stroke (blue → amber → gold)
- Filled area gradient beneath the line
- Data point markers (highlighted dot for the peak)
- Floating "peak" callout label
- Dashed vertical guideline at the peak
- Precipitation probability bars beneath the chart

### 1.5 Chapter III — 5-day almanac
A 5-cell grid showing the upcoming five days with:
- Day-of-week label (highlighted for today)
- Weather condition icon
- High temperature (large serif display)
- Low temperature (small mono)
- Precipitation probability with type indicator (rain/snow/storm)
- Trend bars below the grid showing the week's temperature rhythm

### 1.6 Unit toggle
The °C / °F toggle in the masthead converts all temperatures and wind speeds (mph ↔ km/h) instantly across the entire app. Preference persists across sessions.

### 1.7 Theme toggle
A circular sun/moon button in the masthead switches between:
- **Dark theme** — charcoal black, cream type, amber accents (default)
- **Light theme** — cream paper, dark ink, burnt-orange accents

Both themes use the same Fraunces editorial typography and atmospheric backdrop.

### 1.8 Persistence
All saved zip codes, the unit choice, and the theme preference are stored in `localStorage` under the `skycast.*` namespace. Returning users see their dashboard fully re-hydrated on load.

### 1.9 Empty state
If no zip codes are saved, a centered prompt invites users to begin with a station. Once they add one, the full dashboard appears.

---

## 2. User flow

### 2.1 First-time user

1. User lands on Skycast (dark theme, no stations)
2. Sees masthead, zip input field, and the empty-state prompt
3. Types a 5-digit zip (e.g. 10001) and clicks Add
   → Validation: 5 digits, not a duplicate, under limit
   → App geocodes the zip and fetches the forecast
   → Hero appears featuring the new station with full data
   → Station card appears below
   → Hourly chart and 5-day almanac render beneath
4. Saved to localStorage automatically

### 2.2 Returning user

1. App mounts, reads localStorage
2. Saved zip codes hydrate to the stations grid (skeleton loaders show while loading)
3. The first saved zip becomes the active "featured" station
4. Each zip triggers a fresh forecast fetch in parallel
5. As each completes, its card populates and the active one drives the hero/chart/almanac

### 2.3 Switching the featured station

1. User clicks a different station card
2. Card gains accent border + glow + "ACTIVE" label
3. Hero, hourly chart, and almanac all re-render with the new station's data
4. Smooth transition without re-fetching (data is cached in memory)

### 2.4 Removing a station

1. User hovers a card → small × button appears top-right
2. Clicking × removes the station
3. localStorage updates
4. If the removed station was active, the next remaining station becomes active
5. If no stations remain, the empty state returns

### 2.5 Changing units or theme

1. User clicks °F / °C → all temperatures and wind speeds re-render instantly
2. User clicks the theme button → background, type, and palette swap with smooth transition

---

## 3. Functional behavior

### 3.1 Input validation
- Zip codes must be exactly 5 digits (non-numeric input is stripped)
- The Add button is disabled until 5 digits are entered and the limit is not reached
- Duplicate zip codes are rejected with an inline error
- A 6th station attempt is blocked
- Invalid zip codes (not found by Zippopotam) show a friendly "Zip code XXXXX not found" message and are not persisted

### 3.2 Error handling
- Failed geocoding lookups never persist to localStorage
- Each card fetches independently — one failure doesn't block other locations
- All errors surface via the `.zip-error` alert below the input

### 3.3 Loading states
- Station cards show a skeleton shimmer while their forecast is loading
- The hero shows a placeholder title until data arrives
- Hydration of saved zips happens in parallel — no waterfalls

### 3.4 Responsive design
- Above 880px: full editorial layout with side-by-side hero
- Between 720–880px: hero stacks vertically, grid adapts
- Below 720px: single-column layout, smaller display type, almanac stacks
- The 5-day grid collapses to a vertical list on narrow viewports
- All sections maintain rhythm via consistent padding and the chapter eyebrow system

### 3.5 Accessibility
- All interactive elements have ARIA labels
- Station cards are keyboard-navigable (Tab + Enter/Space)
- Toggle buttons expose `aria-pressed` state
- Error messages use `role="alert"` for screen reader announcement
- Live regions on the masthead's station count
- Weather icons are decorative (`aria-hidden="true"`); their meaning is conveyed by the condition label
- All weather palette colors meet WCAG AA contrast against their backgrounds

### 3.6 Editorial copy
The poetic headline and lede text in the hero are generated from a curated mapping of WMO weather codes to atmospheric prose. Cold rain becomes "Cold rain over the streets. A day to stay indoors with something warm." Clear hot weather becomes "A bright, hot sky. Find shade where you can; hydrate often." This editorial layer makes each weather state feel intentional rather than mechanical.
