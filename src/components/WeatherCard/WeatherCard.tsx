import { AnimatePresence, motion } from 'framer-motion'
import { WeatherIcon } from './WeatherIcon'
import type { WeatherCardProps } from './types'
import './WeatherCard.css'

export function WeatherCard({
  brand = 'Skylight',
  location,
  temperature,
  unit = 'F',
  condition,
  summary,
}: WeatherCardProps) {
  return (
    <motion.article
      className={`weather-card weather-card--${condition}`}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${summary} in ${location}, ${temperature}°${unit}`}
    >
      <div className="weather-card__glow" aria-hidden="true" />

      <header className="weather-card__brand">{brand}</header>

      <div className="weather-card__body">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${condition}-${temperature}`}
            className="weather-card__reading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="weather-card__temp">
              {temperature}
              <span className="weather-card__unit">°{unit}</span>
            </p>
            <p className="weather-card__summary">{summary}</p>
            <p className="weather-card__location">{location}</p>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <WeatherIcon condition={condition} />
        </AnimatePresence>
      </div>
    </motion.article>
  )
}
