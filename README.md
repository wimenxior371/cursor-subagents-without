# Mini Bali Trip Planner

A small Next.js app that helps travelers build a simple Bali day plan. Choose an area, travel style, and day length to get a suggested itinerary with stops, timing, and practical tips. Plans can be saved locally in the browser.

## Tech stack

- **Next.js 15** (App Router)
- **React 19** with **TypeScript**
- **Tailwind CSS** for styling
- **Vitest** + **React Testing Library** for tests
- **localStorage** for saved plans (no backend)

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tests

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

## Itinerary logic

Recommendations live in `src/lib/recommendation.ts`, separate from the UI.

1. The user selects **area** (Sanur, Ubud, Seminyak, Munduk), **travel style** (Relaxed, Family, Adventure), and **day length** (Half day, Full day).
2. The app builds a lookup key like `ubud-relaxed-full-day`.
3. If a curated template exists for that key, it is returned with 3–5 stops, estimated times, descriptions, and a practical note.
4. If no exact match exists, a **fallback itinerary** is returned so the user always gets a usable plan.

Eight area/style/length combinations have tailored content; the rest use the fallback. This keeps the logic deterministic, easy to test, and simple to extend.

## Project structure

```
src/
  app/              # Next.js pages and global styles
  components/       # Planner form, itinerary display, saved plan
  lib/
    types.ts        # Shared TypeScript types
    recommendation.ts  # Itinerary lookup and form validation
    storage.ts      # localStorage helpers
```

## Known limitations

- No maps, bookings, or real-time data
- Saved plans are stored only in the current browser
- Not all 24 area/style/length combinations have unique curated content yet
- Single-page experience with no user accounts

## Future improvements

- More curated itineraries for remaining combinations
- Shareable text summary or print-friendly view
- Dark mode
- Optional Playwright smoke test
