# Animated Weather Card — Architecture Plan

A simple, presentational React weather card with condition-driven themes and motion. Designed to drop into any React web app and later connect to a weather API without changing the visual layer.

## Goals

- One clear composition: location, condition, temperature, feels-like
- Condition-based atmosphere (gradient + animated scene)
- Smooth entrance / condition switch / ambient loops
- No data-fetching inside the card (keep it presentational)

## Step-by-step architecture

### 1. Define the data contract

Create a typed model the UI depends on:

```ts
type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'stormy'

type WeatherCardData = {
  location: string
  temperature: number
  feelsLike: number
  condition: WeatherCondition
  conditionLabel: string
  unit?: 'F' | 'C'
}
```

Map API responses (OpenWeather, WeatherAPI, etc.) into this shape in a separate adapter layer.

### 2. Theme map by condition

Keep visual tokens outside the component markup:

| Condition | Role |
| --- | --- |
| `sunny` | Warm amber → teal gradient, pulsing sun |
| `cloudy` | Cool slate gradient, drifting clouds |
| `rainy` | Deep blue-gray, falling rain |
| `stormy` | Near-night slate, rain + lightning flash |

File: `src/components/WeatherCard/themes.ts`

### 3. Split the visual layers

```
WeatherCard (shell + typography)
  └── WeatherScene (animated atmosphere)
```

- **WeatherCard** owns layout, copy, and entrance motion
- **WeatherScene** owns sun / clouds / rain / flash loops
- CSS handles structure and decorative cloud shapes
- Framer Motion handles keyframe and presence animations

### 4. Animation budget (2–3 intentional motions)

1. **Card entrance** — fade + slight lift on mount / hover
2. **Ambient loops** — sun pulse, cloud drift, rain fall, storm flash
3. **Condition swap** — `AnimatePresence` crossfade when `condition` changes

Respect `prefers-reduced-motion` in a follow-up if shipping to production.

### 5. Wire a thin demo / container

`App` (or a future `WeatherCardContainer`) holds sample or fetched state and passes `WeatherCardData` down. Condition chips in the demo only exist for preview — they are not part of the card.

### 6. Optional next steps (not required for v1)

- Adapter: `fetchWeather(city) → WeatherCardData`
- Unit toggle (°F / °C)
- Skeleton / error states
- Hourly strip as a *separate* section below the card (do not clutter the card)

## File layout

```
src/components/WeatherCard/
  types.ts          # data contract
  themes.ts         # condition → visual tokens
  WeatherScene.tsx  # animated atmosphere
  WeatherCard.tsx   # presentational card
  WeatherCard.css   # layout + decorative shapes
  index.ts          # public exports
```

## NPM packages

| Package | Why |
| --- | --- |
| `react` / `react-dom` | UI runtime |
| `framer-motion` | Declarative entrance, presence, and looping motion |
| `vite` + `@vitejs/plugin-react` | Dev server and bundling (demo app) |
| `typescript` | Typed props and condition unions |

**Not needed for this v1**

- Icon libraries (scene is CSS/motion shapes)
- CSS frameworks / UI kits
- Weather SDKs (add later behind an adapter)

### Install (demo)

```bash
npm create vite@latest weather-card-demo -- --template react-ts
cd weather-card-demo
npm install
npm install framer-motion
```

## Data flow

```
Weather API / mock samples
        │
        ▼
  adapter → WeatherCardData
        │
        ▼
     WeatherCard
        ├── themes[condition]
        └── WeatherScene(condition)
```

## Visual preview

A static mock of the sunny state lives at:

`docs/weather-card-preview.png`

Run the interactive demo:

```bash
npm run dev
```
