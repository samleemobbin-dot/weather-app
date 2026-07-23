import { useState } from 'react'
import { WeatherCard, type WeatherCardData, type WeatherCondition } from './components/WeatherCard'
import './App.css'

const samples: Record<WeatherCondition, WeatherCardData> = {
  sunny: {
    location: 'San Francisco',
    temperature: 72,
    feelsLike: 68,
    condition: 'sunny',
    conditionLabel: 'Partly Cloudy',
    unit: 'F',
  },
  cloudy: {
    location: 'Seattle',
    temperature: 58,
    feelsLike: 55,
    condition: 'cloudy',
    conditionLabel: 'Overcast',
    unit: 'F',
  },
  rainy: {
    location: 'Portland',
    temperature: 51,
    feelsLike: 47,
    condition: 'rainy',
    conditionLabel: 'Light Rain',
    unit: 'F',
  },
  stormy: {
    location: 'Chicago',
    temperature: 44,
    feelsLike: 38,
    condition: 'stormy',
    conditionLabel: 'Thunderstorms',
    unit: 'F',
  },
}

const conditions = Object.keys(samples) as WeatherCondition[]

function App() {
  const [active, setActive] = useState<WeatherCondition>('sunny')

  return (
    <main className="demo">
      <div className="demo__atmosphere" />

      <section className="demo__intro">
        <p className="demo__eyebrow">Weather Card</p>
        <h1>Animated forecast at a glance</h1>
        <p className="demo__lede">
          A single presentational card with condition-driven motion, themes, and
          typography — ready to wire to any weather API.
        </p>
      </section>

      <section className="demo__stage" aria-live="polite">
        <WeatherCard data={samples[active]} />
      </section>

      <section className="demo__controls" aria-label="Weather conditions">
        {conditions.map((condition) => (
          <button
            key={condition}
            type="button"
            className={
              condition === active
                ? 'demo__chip demo__chip--active'
                : 'demo__chip'
            }
            onClick={() => setActive(condition)}
          >
            {condition}
          </button>
        ))}
      </section>
    </main>
  )
}

export default App
