export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'stormy'

export type WeatherCardData = {
  location: string
  temperature: number
  feelsLike: number
  condition: WeatherCondition
  conditionLabel: string
  unit?: 'F' | 'C'
}

export type WeatherTheme = {
  gradient: string
  accent: string
  text: string
  muted: string
}
