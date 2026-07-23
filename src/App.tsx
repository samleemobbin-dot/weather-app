import { useState } from 'react'
import { WeatherCard } from './components/WeatherCard'
import type { WeatherCondition } from './components/WeatherCard'
import './App.css'

const samples: Record<
  WeatherCondition,
  { location: string; temperature: number; summary: string }
> = {
  sunny: {
    location: 'San Diego',
    temperature: 78,
    summary: 'Clear and bright',
  },
  'partly-cloudy': {
    location: 'San Francisco',
    temperature: 72,
    summary: 'Partly cloudy',
  },
  rainy: {
    location: 'Seattle',
    temperature: 58,
    summary: 'Light rain',
  },
  stormy: {
    location: 'Chicago',
    temperature: 61,
    summary: 'Thunderstorms',
  },
}

const conditions: WeatherCondition[] = [
  'sunny',
  'partly-cloudy',
  'rainy',
  'stormy',
]

const labels: Record<WeatherCondition, string> = {
  sunny: 'Sunny',
  'partly-cloudy': 'Partly cloudy',
  rainy: 'Rainy',
  stormy: 'Stormy',
}

export default function App() {
  const [condition, setCondition] = useState<WeatherCondition>('partly-cloudy')
  const sample = samples[condition]

  return (
    <main className={`demo demo--${condition}`}>
      <div className="demo__sky" aria-hidden="true" />

      <section className="demo__stage">
        <WeatherCard
          brand="Skylight"
          location={sample.location}
          temperature={sample.temperature}
          unit="F"
          condition={condition}
          summary={sample.summary}
        />

        <div className="demo__controls" role="group" aria-label="Weather condition">
          {conditions.map((value) => (
            <button
              key={value}
              type="button"
              className={
                value === condition
                  ? 'demo__chip demo__chip--active'
                  : 'demo__chip'
              }
              onClick={() => setCondition(value)}
            >
              {labels[value]}
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}
