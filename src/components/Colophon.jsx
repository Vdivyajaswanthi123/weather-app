import React from 'react'

export function Colophon() {
  return (
    <footer className="colophon">
      <div className="colophon-left">
        <div className="name">Skycast</div>
        <div className="tag">— A study in atmosphere —</div>
      </div>
      <div className="colophon-right">
        <div className="label">Observations by</div>
        <div className="credit">
          <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
          {' · '}
          <a href="https://zippopotam.us/" target="_blank" rel="noopener noreferrer">Zippopotam</a>
        </div>
      </div>
    </footer>
  )
}
