export type WeatherCondition =
  | 'sunny'
  | 'partly-cloudy'
  | 'rainy'
  | 'stormy'

export type WeatherCardProps = {
  brand?: string
  location: string
  temperature: number
  unit?: 'F' | 'C'
  condition: WeatherCondition
  summary: string
}
