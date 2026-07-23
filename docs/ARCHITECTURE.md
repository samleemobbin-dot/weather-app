# Weather Card — Architecture Plan

A simple animated weather card for a React web app. This document outlines the step-by-step architecture, package choices, and how the demo fits together.

## Goal

Ship a single, self-contained `WeatherCard` that:

1. Shows location, temperature, and condition
2. Animates on mount and when the condition changes
3. Uses a clear visual theme (sky atmosphere + glass surface)
4. Stays easy to plug into a real weather API later

## NPM Packages

| Package | Why |
|---|---|
| `react` / `react-dom` | UI runtime |
| `vite` + `@vitejs/plugin-react` | Fast local demo + build |
| `typescript` | Typed props and condition unions |
| `framer-motion` | Entrance, condition crossfade, floating icon motion |
| `lucide-react` | Lightweight weather icons (Sun, Cloud, CloudRain, CloudLightning) |

**Optional later (not required for the demo):**

| Package | Why |
|---|---|
| `@tanstack/react-query` | Fetch + cache Open-Meteo / weather API data |
| `zod` | Validate API payloads before rendering |

## Step-by-Step Architecture

```
src/
  components/
    WeatherCard/
      types.ts          # WeatherCondition + WeatherCardProps
      WeatherIcon.tsx   # Animated icon by condition
      WeatherCard.tsx   # Presentational card shell
      WeatherCard.css   # Theme tokens + layout + keyframes
      index.ts          # Public export
  App.tsx               # Demo host + condition switcher
  index.css             # Page atmosphere / fonts
```

### Step 1 — Define the data contract

Keep the card API small and stable:

```ts
type WeatherCondition = 'sunny' | 'partly-cloudy' | 'rainy' | 'stormy'

type WeatherCardProps = {
  brand?: string
  location: string
  temperature: number
  unit?: 'F' | 'C'
  condition: WeatherCondition
  summary: string
}
```

The card does **not** fetch data. A parent (or React Query hook) owns networking.

### Step 2 — Theme tokens

CSS variables live on `.weather-card` / `:root`:

- Sky gradient (page atmosphere)
- Glass fill / border / shadow
- Accent (sun gold, rain teal)
- Type scale for brand vs temperature

This keeps the card swappable without rewriting JSX.

### Step 3 — Presentational `WeatherCard`

One composition:

1. Brand wordmark (hero-level signal)
2. Temperature as the primary reading
3. One short summary line + location
4. One dominant animated weather icon

Use `framer-motion` for:

- Card mount (`opacity` + slight `y`)
- Content crossfade when `condition` / `temperature` change (`AnimatePresence` + `key`)

### Step 4 — `WeatherIcon` layer

Map `condition → icon + motion preset`:

| Condition | Icon | Motion |
|---|---|---|
| sunny | Sun | Soft rotate / pulse |
| partly-cloudy | CloudSun | Gentle horizontal drift |
| rainy | CloudRain | Vertical drip loop |
| stormy | CloudLightning | Brief flash scale |

Icons are decorative; accessibility comes from visible text + `aria-label` on the card.

### Step 5 — Demo host (`App`)

The demo proves the architecture without an API:

- Static sample payloads per condition
- A small control group to swap conditions
- Full-bleed sky background so the card reads as one composition

### Step 6 — Integration path (production)

1. Fetch current weather (e.g. Open-Meteo)
2. Normalize API codes → `WeatherCondition`
3. Pass normalized props into `<WeatherCard />`
4. Keep loading / error UI outside the card (skeleton or toast in the host)

## Animation Budget (intentional, not noisy)

1. Card entrance on first paint
2. Icon idle loop matching condition
3. Content crossfade on condition change

That is enough presence without competing with the reading of temperature + brand.

## Visual Preview

Static mock generated for planning:

![Weather Card preview](../public/preview/weather-card-preview.png)

Run the live animated demo:

```bash
npm install
npm run dev
```
