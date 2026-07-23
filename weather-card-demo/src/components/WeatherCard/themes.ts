import type { WeatherCondition, WeatherTheme } from './types'

export const weatherThemes: Record<WeatherCondition, WeatherTheme> = {
  sunny: {
    gradient: 'linear-gradient(155deg, #f0b45a 0%, #d9783a 42%, #3d7a8c 100%)',
    accent: '#ffe7a8',
    text: '#fff8ef',
    muted: 'rgba(255, 248, 239, 0.78)',
  },
  cloudy: {
    gradient: 'linear-gradient(160deg, #8fa4b8 0%, #5f758c 45%, #3a4f63 100%)',
    accent: '#d7e2ec',
    text: '#f4f7fa',
    muted: 'rgba(244, 247, 250, 0.78)',
  },
  rainy: {
    gradient: 'linear-gradient(165deg, #4f6f86 0%, #2f4d63 50%, #1c3344 100%)',
    accent: '#9ec4d8',
    text: '#eef6fb',
    muted: 'rgba(238, 246, 251, 0.76)',
  },
  stormy: {
    gradient: 'linear-gradient(168deg, #3a4558 0%, #232b3a 48%, #141820 100%)',
    accent: '#c9d6ef',
    text: '#eef2f8',
    muted: 'rgba(238, 242, 248, 0.74)',
  },
}
