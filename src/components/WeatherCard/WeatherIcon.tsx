import { motion } from 'framer-motion'
import {
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
} from 'lucide-react'
import type { WeatherCondition } from './types'

const iconMap = {
  sunny: Sun,
  'partly-cloudy': CloudSun,
  rainy: CloudRain,
  stormy: CloudLightning,
} as const

const idleMotion: Record<
  WeatherCondition,
  {
    animate: Record<string, number | number[]>
    transition: Record<string, unknown>
  }
> = {
  sunny: {
    animate: { rotate: [0, 8, -8, 0], scale: [1, 1.06, 1] },
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
  'partly-cloudy': {
    animate: { x: [0, 10, -6, 0], y: [0, -4, 2, 0] },
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
  },
  rainy: {
    animate: { y: [0, 6, 0] },
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  stormy: {
    animate: { scale: [1, 1.08, 0.98, 1.04, 1], opacity: [1, 0.7, 1, 0.85, 1] },
    transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
}

type WeatherIconProps = {
  condition: WeatherCondition
}

export function WeatherIcon({ condition }: WeatherIconProps) {
  const Icon = iconMap[condition]
  const idle = idleMotion[condition]

  return (
    <motion.div
      className="weather-icon"
      key={condition}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      aria-hidden="true"
    >
      <motion.div animate={idle.animate} transition={idle.transition}>
        <Icon strokeWidth={1.4} />
      </motion.div>
    </motion.div>
  )
}
