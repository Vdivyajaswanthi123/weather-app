import React from 'react'
import { WeatherIcon } from './WeatherIcon'

export function EmptyState() {
  return (
    <section className="empty-state">
      <div className="empty-icon">
        <WeatherIcon type="cloud-sun" size={32} color="var(--accent)" animate={false} />
      </div>
      <h3 className="empty-title">
        Begin with a <span className="em">station.</span>
      </h3>
      <p className="empty-text">
        Enter a 5-digit US zip code above to start tracking weather across up to five locations.
      </p>
    </section>
  )
}
