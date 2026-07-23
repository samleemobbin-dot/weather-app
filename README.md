# Skylight Weather Card

Animated React weather card demo with architecture notes and a static visual preview.

## Quick start

```bash
npm install
npm run dev
```

## Docs

- Architecture plan, package list, and step-by-step structure: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Static visual preview: [`public/preview/weather-card-preview.png`](public/preview/weather-card-preview.png)

## Packages used

- `react` / `react-dom` — UI
- `vite` — demo app tooling
- `framer-motion` — card entrance, crossfade, icon loops
- `lucide-react` — weather icons

## Component API

```tsx
import { WeatherCard } from './components/WeatherCard'

<WeatherCard
  brand="Skylight"
  location="San Francisco"
  temperature={72}
  unit="F"
  condition="partly-cloudy"
  summary="Partly cloudy"
/>
```
