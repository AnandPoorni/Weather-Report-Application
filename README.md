# Weather Report — React UI

A simple, polished weather report application matching the requested flow: city textbox, Get Report button, then Weather, Temperature and Description results.

## Setup
1. Install Node.js.
2. In this folder run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
4. Add your WeatherAPI key to `.env`:
   `REACT_APP_WEATHER_API_KEY=your_actual_key`
5. Run `npm start` and open http://localhost:3000.

Get an API key at https://www.weatherapi.com/. If the key is rejected, check that it was copied correctly and is active.

## Main files
- `src/components/Weather.js`: form, Axios request, React state and error handling.
- `src/styles.css`: card design, responsive layout and visual styling.
- `src/App.js`: page wrapper.

The API key in a React frontend is visible to browser users. This is suitable for a learning assignment; production apps should call the weather provider from a backend that keeps the key private.
