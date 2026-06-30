# Weather App

A clean, responsive weather dashboard built with React and Vite. Search any city to see a simulated current weather snapshot, a 5-day forecast, and key stats like humidity, wind, visibility, and pressure — all wrapped in a dynamic background that shifts with the weather condition.

> **Note:** This version uses locally generated mock weather data (deterministically derived from the city name) rather than a live weather API. It's built to demonstrate UI/UX, state management, and component design in React.

## Features

- Search any city name and get an instant weather snapshot
- Dynamic gradient background that changes based on weather condition (clear, rain, snow, storm, fog, etc.)
- Current conditions: temperature, feels-like, high/low, humidity, wind speed & direction, visibility, pressure, and cloud cover
- 5-day forecast cards with day-of-week and high/low temps
- Loading and error states handled gracefully
- Fully responsive, mobile-friendly layout

## Tech Stack

- **React 18** — UI library
- **Vite 5** — build tool and dev server
- **Inline CSS-in-JS** — no external CSS framework, fully self-contained styling

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/pandeysankalp061-prog/WeatherApp.git
cd WeatherApp
npm install
```

### Run locally

```bash
npm run dev
```

Then open the URL shown in your terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
run_weather_local/
├── src/
│   ├── WeatherApp.jsx   # Main component — UI, mock data generation, state
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## How It Works

Weather data is generated locally in `WeatherApp.jsx` using a simple seeded function based on the city name, so the same city always returns consistent results. This makes the app fully functional offline with zero API keys or setup required.

## Future Improvements

- Connect to a real weather API (e.g., OpenWeatherMap or WeatherAPI) for live data
- Add geolocation-based weather lookup
- Add unit toggle (°C / °F)
- Add search history / favorite cities

## License

This project is open source and available for personal or educational use.
