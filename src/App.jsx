import React, { useState, useEffect, useCallback } from 'react'
import { Masthead } from './components/Masthead'
import { Hero } from './components/Hero'
import { ZipInput } from './components/ZipInput'
import { StationsGrid } from './components/StationsGrid'
import { HourlyChart } from './components/HourlyChart'
import { Almanac } from './components/Almanac'
import { Colophon } from './components/Colophon'
import { EmptyState } from './components/EmptyState'
import { useLocalStorage } from './hooks/useLocalStorage'
import { getWeatherForZip } from './utils/weatherApi'

export default function App() {
  // Persisted state
  const [savedZips, setSavedZips] = useLocalStorage('skycast.zips', [])
  const [unit, setUnit] = useLocalStorage('skycast.unit', 'F')
  const [theme, setTheme] = useLocalStorage('skycast.theme', 'dark')

  // Runtime state
  const [weatherData, setWeatherData] = useState({})
  const [activeZip, setActiveZip] = useState(null)

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const fetchWeather = useCallback(async (zip) => {
    const data = await getWeatherForZip(zip)
    setWeatherData(prev => ({ ...prev, [zip]: data }))
    return data
  }, [])

  // Hydrate saved zips on mount
  useEffect(() => {
    savedZips.forEach(zip => {
      if (!weatherData[zip]) {
        fetchWeather(zip).catch(err => console.warn(`Failed to load ${zip}:`, err))
      }
    })
    if (!activeZip && savedZips.length > 0) {
      setActiveZip(savedZips[0])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleAdd = async (zip) => {
    if (savedZips.includes(zip)) {
      throw new Error(`Station ${zip} is already tracked`)
    }
    await fetchWeather(zip)
    setSavedZips(prev => [...prev, zip])
    if (!activeZip) setActiveZip(zip)
  }

  const handleRemove = (zip) => {
    setSavedZips(prev => prev.filter(z => z !== zip))
    setWeatherData(prev => {
      const next = { ...prev }
      delete next[zip]
      return next
    })
    if (activeZip === zip) {
      const remaining = savedZips.filter(z => z !== zip)
      setActiveZip(remaining[0] || null)
    }
  }

  const activeData = activeZip ? weatherData[activeZip] : null

  return (
    <div className="app">
      <Masthead
        unit={unit}
        onUnitChange={setUnit}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        stationCount={savedZips.length}
      />

      {savedZips.length === 0 ? (
        <>
          <ZipInput count={savedZips.length} onAdd={handleAdd} />
          <EmptyState />
        </>
      ) : (
        <>
          <Hero data={activeData} unit={unit} />
          <ZipInput count={savedZips.length} onAdd={handleAdd} />
          <StationsGrid
            savedZips={savedZips}
            weatherData={weatherData}
            unit={unit}
            activeZip={activeZip}
            onSelect={setActiveZip}
            onRemove={handleRemove}
          />
          {activeData && (
            <>
              <HourlyChart data={activeData} unit={unit} />
              <Almanac data={activeData} unit={unit} />
            </>
          )}
        </>
      )}

      <Colophon />
    </div>
  )
}
