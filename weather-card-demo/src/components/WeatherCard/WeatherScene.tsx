import { AnimatePresence, motion } from 'framer-motion'
import type { WeatherCondition } from './types'

type WeatherSceneProps = {
  condition: WeatherCondition
  accent: string
}

const rainDrops = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: 18 + ((i * 23) % 74),
  delay: (i % 5) * 0.18,
  duration: 1.1 + (i % 3) * 0.15,
}))

export function WeatherScene({ condition, accent }: WeatherSceneProps) {
  return (
    <div className="weather-scene" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={condition}
          className="weather-scene__layer"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {(condition === 'sunny' || condition === 'cloudy') && (
            <motion.div
              className="weather-scene__sun"
              style={{ background: accent }}
              animate={{
                scale: [1, 1.06, 1],
                rotate: [0, 8, 0],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {(condition === 'cloudy' ||
            condition === 'rainy' ||
            condition === 'stormy' ||
            condition === 'sunny') && (
            <>
              <motion.div
                className="weather-scene__cloud weather-scene__cloud--a"
                animate={{ x: [0, 14, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="weather-scene__cloud weather-scene__cloud--b"
                animate={{ x: [0, -12, 0] }}
                transition={{
                  duration: 8.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.4,
                }}
              />
            </>
          )}

          {(condition === 'rainy' || condition === 'stormy') &&
            rainDrops.map((drop) => (
              <motion.span
                key={drop.id}
                className="weather-scene__rain"
                style={{ left: `${drop.x}%` }}
                animate={{ y: ['-10%', '120%'], opacity: [0, 1, 0] }}
                transition={{
                  duration: drop.duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: drop.delay,
                }}
              />
            ))}

          {condition === 'stormy' && (
            <motion.div
              className="weather-scene__flash"
              animate={{ opacity: [0, 0, 0.55, 0, 0, 0.35, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                times: [0, 0.62, 0.66, 0.7, 0.82, 0.86, 1],
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
