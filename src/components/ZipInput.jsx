import React, { useState } from 'react'

const MAX_LOCATIONS = 5

export function ZipInput({ count, onAdd }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const atLimit = count >= MAX_LOCATIONS

  const handleSubmit = (e) => {
    e.preventDefault()
    const zip = value.trim()
    setError('')

    if (!/^\d{5}$/.test(zip)) {
      setError('Enter a valid 5-digit US zip code')
      return
    }
    if (atLimit) {
      setError('Maximum of 5 stations reached')
      return
    }

    onAdd(zip)
      .then(() => setValue(''))
      .catch(err => setError(err.message || 'Failed to add station'))
  }

  return (
    <section className="zip-section" aria-label="Add tracked zip code">
      <form className="zip-row" onSubmit={handleSubmit}>
        <span className="zip-label">Add station ·</span>
        <input
          className="zip-input"
          type="text"
          inputMode="numeric"
          pattern="\d{5}"
          maxLength={5}
          placeholder={atLimit ? 'Limit reached' : 'Enter 5-digit zip code'}
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, ''))
            setError('')
          }}
          disabled={atLimit}
          aria-label="Zip code"
        />
        <button
          type="submit"
          className="zip-add"
          disabled={atLimit || value.length !== 5}
        >
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="8" y1="3" x2="8" y2="13" />
            <line x1="3" y1="8" x2="13" y2="8" />
          </svg>
          Add
        </button>
        <span className="zip-counter">
          <strong>{count}</strong> of {MAX_LOCATIONS}
        </span>
      </form>

      {error && <div className="zip-error" role="alert">{error}</div>}
    </section>
  )
}
