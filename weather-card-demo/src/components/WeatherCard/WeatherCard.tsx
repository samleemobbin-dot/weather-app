import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { weatherThemes } from './themes'
import type { WeatherCardData } from './types'
import { WeatherScene } from './WeatherScene'
import './WeatherCard.css'

type WeatherCardProps = {
  data: WeatherCardData
}

export function WeatherCard({ data }: WeatherCardProps) {
  const theme = weatherThemes[data.condition]
  const unit = data.unit ?? 'F'

  return (
    <motion.article
      className="weather-card"
      style={
        {
          background: theme.gradient,
          color: theme.text,
          '--muted': theme.muted,
          '--accent': theme.accent,
        } as CSSProperties
      }
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <WeatherScene condition={data.condition} accent={theme.accent} />

      <header className="weather-card__header">
        <p className="weather-card__location">{data.location}</p>
        <p className="weather-card__condition">{data.conditionLabel}</p>
      </header>

      <div className="weather-card__temp-block">
        <motion.p
          key={`${data.temperature}-${unit}`}
          className="weather-card__temp"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {data.temperature}
          <span className="weather-card__unit">°{unit}</span>
        </motion.p>
        <p className="weather-card__feels">
          Feels like {data.feelsLike}°{unit}
        </p>
      </div>
    </motion.article>
  )
}
