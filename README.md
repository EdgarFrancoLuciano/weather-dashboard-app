# Weather Dashboard

Search a city and see the current weather and a 5-day forecast, using the OpenWeatherMap API.

**Live demo:** https://weather-dashboard-app-nine.vercel.app

## Features

- Current weather: temperature, description, humidity, wind (km/h) and "feels like".
- 5-day forecast cards.
- "City not found" and network error messages.

## How it works

The page never talks to OpenWeatherMap directly. It calls `/api/clima`, a Vercel serverless function (`api/clima.js`) that adds the API key on the server side, so the key is not exposed in the browser or in this repository. Successful responses are cached for 10 minutes to save API calls.

## Setup

1. Get an API key at https://openweathermap.org.
2. In Vercel: **Project → Settings → Environment Variables**, add `OPENWEATHER_API_KEY` with your key (Production and Preview).
3. Deploy. Opening `index.html` directly from disk does not work, because `/api/clima` only exists on Vercel (or locally with `vercel dev`).

## Technologies

- HTML, CSS and vanilla JavaScript (fetch, async/await)
- Vercel serverless function (Node.js)
- OpenWeatherMap REST API
