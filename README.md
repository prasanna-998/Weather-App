# SkyFlow Weather Dashboard

A premium, modern, and highly responsive **Glassmorphic Weather Dashboard** designed to fetch real-time weather information, 24-hour hourly projections, 7-day forecasts, air quality index, UV index, and sunrise/sunset cycles.

Developed by **Prasanna Behera** ([prasannajit212@gmail.com](mailto:prasannajit212@gmail.com)).

---

## 🌟 Features

- 🌍 **City Search & Autocomplete**: Real-time suggestions query as you type to easily find and select destinations.
- 📍 **GPS Geolocation**: Fetch weather for your current position via browser Geolocation API and reverse-geocode to display city name.
- 🌡️ **Dual Unit Toggle**: Instantly switch temperatures across the entire dashboard between Celsius (°C) and Fahrenheit (°F).
- 🎨 **Dynamic Atmosphere Themes**: The background gradient adapts dynamically to the target city's weather condition (Clear Day, Clear Night, Overcast, Rain, Snow, Storm).
- 📅 **7-Day Forecast & Range Bars**: Provides minimum/maximum temperature ranges visually positioned inside bar sliders, inspired by Apple Weather.
- 🕒 **Timezone-Aligned Local Clock**: Calculates and displays the local time of the searched city dynamically using timezone offsets.
- 📊 **Detailed Weather Highlights**:
  - Real-feel temperature.
  - Humidity percentage.
  - Wind speed & direction.
  - UV Index categorization.
  - US Air Quality Index (AQI) bar colored by hazard levels (Good, Moderate, Poor, etc.).
  - Sunrise and Sunset local times.
- ⭐ **Favorites & Recents Management**: Save your favorite cities to a persistent dashboard sidebar. View recent searches cached locally.
- ⚡ **Premium Animated Icons**: Built using custom, high-performance inline SVG vectors with CSS micro-animations.

---

## 🛠️ Technologies Used

- **Frontend Structure**: HTML5 (Semantic elements)
- **Styling**: Vanilla CSS3 (Custom Variables, Flexbox/Grid, Glassmorphism, CSS keyframe micro-animations)
- **Logistics**: Asynchronous JavaScript ES6 (Fetch API, Async/Await, Debouncing, localStorage database)
- **APIs**:
  - **Open-Meteo Weather API**: For weather and hourly/daily forecast data (Keyless).
  - **Open-Meteo Geocoding API**: For autocomplete city coordinates resolving (Keyless).
  - **Open-Meteo Air Quality API**: For AQI pollution indicators (Keyless).
  - **OpenStreetMap Nominatim API**: For geolocation coordinate reverse-lookup (Keyless).

---

## 🚀 How to Run the App

Since this is a client-side frontend application with **no external package installations or API keys required**, it runs directly in any modern web browser.

1. **Download/Clone** this repository directory.
2. Locate the [index.html](file:///d:/Weather%20Application/index.html) file.
3. **Double-click** the file to open it in your web browser, or run a local server (e.g., using VS Code Live Server or python):
   ```bash
   python -m http.server 8000
   ```
4. Search for any city (e.g., "Paris", "Mumbai", "London") or click the GPS button to see it in action!

---

## 📂 Project Structure

```text
weather-app/
├── index.html       # Application HTML layout
├── style.css        # Custom Glassmorphic design and responsiveness styles
├── script.js        # Geocoding, API calls, and local storage state controller
└── README.md        # Documentation and contributor info
```
