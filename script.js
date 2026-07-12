// ==========================================
// STATE MANAGEMENT
// ==========================================
const state = {
  currentCity: "New York",
  currentCountry: "US",
  coordinates: { lat: 40.7143, lon: -74.006 },
  unit: "C", // 'C' or 'F'
  favorites: JSON.parse(localStorage.getItem("skyflow_favorites")) || [],
  recents: JSON.parse(localStorage.getItem("skyflow_recents")) || [],
  weatherData: null,
  aqiData: null
};

// ==========================================
// WMO WEATHER CODES MAPPING & SVG ICONS
// ==========================================
const SVG_ICONS = {
  clearDay: `<svg viewBox="0 0 64 64" width="100%" height="100%"><g class="svg-spin"><circle cx="32" cy="32" r="12" fill="#ffd700" stroke="#f39c12" stroke-width="2"/><line x1="32" y1="12" x2="32" y2="4" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="32" y1="52" x2="32" y2="60" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="12" y1="32" x2="4" y2="32" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="52" y1="32" x2="60" y2="32" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="18" y1="18" x2="12" y2="12" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="46" y1="46" x2="52" y2="52" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="18" y1="46" x2="12" y2="52" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/><line x1="46" y1="18" x2="52" y2="12" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/></g></svg>`,
  clearNight: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M42,38 A16,16 0 1,1 34,16 A18,18 0 1,0 42,38 Z" fill="#f5f6fa" stroke="#dcdde1" stroke-width="1.5" class="svg-float" /></svg>`,
  cloudyDay: `<svg viewBox="0 0 64 64" width="100%" height="100%"><g class="svg-spin" transform="translate(-6, -6)"><circle cx="28" cy="28" r="9" fill="#ffd700" stroke="#f39c12" stroke-width="1.5"/><line x1="28" y1="12" x2="28" y2="6" stroke="#ffd700" stroke-width="3" stroke-linecap="round"/><line x1="28" y1="44" x2="28" y2="50" stroke="#ffd700" stroke-width="3" stroke-linecap="round"/><line x1="12" y1="28" x2="6" y2="28" stroke="#ffd700" stroke-width="3" stroke-linecap="round"/><line x1="44" y1="28" x2="50" y2="28" stroke="#ffd700" stroke-width="3" stroke-linecap="round"/></g><path d="M46,42 A8,8 0 0,0 38,34 A10,10 0 0,0 22,38 A7,7 0 0,0 24,52 L46,52 A7,7 0 0,0 46,42 Z" fill="#ffffff" stroke="#bdc3c7" stroke-width="1.5" class="svg-float" /></svg>`,
  cloudyNight: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M36,28 A10,10 0 1,1 30,14 A12,12 0 1,0 36,28 Z" fill="#f5f6fa" stroke="#dcdde1" stroke-width="1" class="svg-float" transform="translate(-4, -4)"/><path d="M46,42 A8,8 0 0,0 38,34 A10,10 0 0,0 22,38 A7,7 0 0,0 24,52 L46,52 A7,7 0 0,0 46,42 Z" fill="#ffffff" stroke="#bdc3c7" stroke-width="1.5" class="svg-float" /></svg>`,
  overcast: `<svg viewBox="0 0 64 64" width="100%" height="100%"><g class="svg-float"><path d="M46,38 A10,10 0 0,0 36,28 A12,12 0 0,0 18,34 A8,8 0 0,0 20,50 L46,50 A8,8 0 0,0 46,38 Z" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="1.5" /><path d="M32,28 A7,7 0 0,0 24,20 A9,9 0 0,0 8,24 A6,6 0 0,0 10,36 L32,36 L32,28 Z" fill="#bdc3c7" stroke="#95a5a6" stroke-width="1" transform="translate(6, -6)" style="opacity: 0.8;"/></g></svg>`,
  fog: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M46,34 A10,10 0 0,0 36,24 A12,12 0 0,0 18,30 A8,8 0 0,0 20,46 L46,46 A8,8 0 0,0 46,34 Z" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="1.5" class="svg-float" /><line x1="14" y1="52" x2="50" y2="52" stroke="#bdc3c7" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="58" x2="44" y2="58" stroke="#bdc3c7" stroke-width="3" stroke-linecap="round"/></svg>`,
  rainy: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M46,32 A10,10 0 0,0 36,22 A12,12 0 0,0 18,28 A8,8 0 0,0 20,44 L46,44 A8,8 0 0,0 46,32 Z" fill="#7f8c8d" stroke="#34495e" stroke-width="1.5" class="svg-float" /><line x1="24" y1="48" x2="20" y2="56" stroke="#3498db" stroke-width="3" stroke-linecap="round" class="svg-rain"/><line x1="32" y1="48" x2="28" y2="56" stroke="#3498db" stroke-width="3" stroke-linecap="round" class="svg-rain" style="animation-delay: 0.3s;"/><line x1="40" y1="48" x2="36" y2="56" stroke="#3498db" stroke-width="3" stroke-linecap="round" class="svg-rain" style="animation-delay: 0.6s;"/></svg>`,
  snowy: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M46,32 A10,10 0 0,0 36,22 A12,12 0 0,0 18,28 A8,8 0 0,0 20,44 L46,44 A8,8 0 0,0 46,32 Z" fill="#bdc3c7" stroke="#95a5a6" stroke-width="1.5" class="svg-float" /><circle cx="24" cy="50" r="2.5" fill="#ffffff" class="svg-snow"/><circle cx="32" cy="52" r="2.5" fill="#ffffff" class="svg-snow" style="animation-delay: 0.7s;"/><circle cx="40" cy="50" r="2.5" fill="#ffffff" class="svg-snow" style="animation-delay: 1.4s;"/></svg>`,
  stormy: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M46,32 A10,10 0 0,0 36,22 A12,12 0 0,0 18,28 A8,8 0 0,0 20,44 L46,44 A8,8 0 0,0 46,32 Z" fill="#2c3e50" stroke="#1a252f" stroke-width="1.5" class="svg-float" /><polygon points="30,44 26,52 32,52 28,60 38,50 32,50" fill="#ffd700" class="svg-lightning"/><line x1="22" y1="46" x2="20" y2="52" stroke="#3498db" stroke-width="2" class="svg-rain"/><line x1="42" y1="46" x2="40" y2="52" stroke="#3498db" stroke-width="2" class="svg-rain" style="animation-delay: 0.5s;"/></svg>`
};

function getWeatherInfo(wmoCode, isDay) {
  // Mapping WMO codes to description, icon template, and body CSS class
  const code = parseInt(wmoCode);
  switch (code) {
    case 0: // Clear sky
      return {
        description: "clear sky",
        icon: isDay ? SVG_ICONS.clearDay : SVG_ICONS.clearNight,
        bodyClass: isDay ? "weather-clear-day" : "weather-clear-night"
      };
    case 1:
    case 2:
      return {
        description: code === 1 ? "mainly clear" : "partly cloudy",
        icon: isDay ? SVG_ICONS.cloudyDay : SVG_ICONS.cloudyNight,
        bodyClass: isDay ? "weather-clear-day" : "weather-clear-night"
      };
    case 3: // Overcast
      return {
        description: "overcast",
        icon: SVG_ICONS.overcast,
        bodyClass: isDay ? "weather-cloudy-day" : "weather-cloudy-night"
      };
    case 45:
    case 48: // Fog
      return {
        description: "foggy",
        icon: SVG_ICONS.fog,
        bodyClass: isDay ? "weather-cloudy-day" : "weather-cloudy-night"
      };
    case 51:
    case 53:
    case 55:
    case 56:
    case 57: // Drizzle
      return {
        description: "drizzle",
        icon: SVG_ICONS.rainy,
        bodyClass: "weather-rainy"
      };
    case 61:
    case 63:
    case 65: // Rain
    case 80:
    case 81:
    case 82: // Rain showers
      return {
        description: "rainy",
        icon: SVG_ICONS.rainy,
        bodyClass: "weather-rainy"
      };
    case 66:
    case 67: // Freezing rain
    case 71:
    case 73:
    case 75: // Snow fall
    case 77: // Snow grains
    case 85:
    case 86: // Snow showers
      return {
        description: "snowy",
        icon: SVG_ICONS.snowy,
        bodyClass: "weather-snowy"
      };
    case 95:
    case 96:
    case 99: // Thunderstorm
      return {
        description: "thunderstorm",
        icon: SVG_ICONS.stormy,
        bodyClass: "weather-stormy"
      };
    default:
      return {
        description: "cloudy",
        icon: SVG_ICONS.overcast,
        bodyClass: isDay ? "weather-cloudy-day" : "weather-cloudy-night"
      };
  }
}

// ==========================================
// DOM ELEMENT QUERIES
// ==========================================
const cityInput = document.getElementById("cityInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const gpsBtn = document.getElementById("gpsBtn");
const autocompleteDropdown = document.getElementById("autocompleteDropdown");
const unitToggle = document.getElementById("unitToggle");
const loadingOverlay = document.getElementById("loadingOverlay");
const errorToast = document.getElementById("errorToast");
const errorMessage = document.getElementById("errorMessage");
const closeErrorBtn = document.getElementById("closeErrorBtn");

// Weather values
const locationName = document.getElementById("locationName");
const localDateTime = document.getElementById("localDateTime");
const currentTemp = document.getElementById("currentTemp");
const weatherIconContainer = document.getElementById("weatherIconContainer");
const weatherCondition = document.getElementById("weatherCondition");
const todayMaxTemp = document.getElementById("todayMaxTemp");
const todayMinTemp = document.getElementById("todayMinTemp");

// Detailed highlights
const feelsLikeVal = document.getElementById("feelsLikeVal");
const humidityVal = document.getElementById("humidityVal");
const windVal = document.getElementById("windVal");
const uvVal = document.getElementById("uvVal");
const aqiBadge = document.getElementById("aqiBadge");
const aqiProgress = document.getElementById("aqiProgress");
const sunriseVal = document.getElementById("sunriseVal");
const sunsetVal = document.getElementById("sunsetVal");

// Containers
const hourlyContainer = document.getElementById("hourlyContainer");
const dailyContainer = document.getElementById("dailyContainer");
const favoritesList = document.getElementById("favoritesList");
const recentsList = document.getElementById("recentsList");
const favoriteBtn = document.getElementById("favoriteBtn");

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function convertTemp(celsius) {
  if (state.unit === "F") {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

function getWindDirection(deg) {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const val = Math.floor((deg / 22.5) + 0.5);
  return directions[val % 16];
}

function getAqiStatus(aqiValue) {
  const val = parseInt(aqiValue);
  if (val <= 50) return { label: "Good", class: "status-good" };
  if (val <= 100) return { label: "Moderate", class: "status-moderate" };
  if (val <= 150) return { label: "Sensitive", class: "status-fair" };
  if (val <= 200) return { label: "Unhealthy", class: "status-poor" };
  return { label: "Very Unhealthy", class: "status-vpoor" };
}

function getUvStatus(uvIndex) {
  const val = parseFloat(uvIndex);
  if (val <= 2.9) return "Low";
  if (val <= 5.9) return "Mod";
  if (val <= 7.9) return "High";
  if (val <= 10.9) return "Very High";
  return "Extreme";
}

function formatTime(isoTimeStr) {
  const time = new Date(isoTimeStr);
  return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Compute dynamic local time of target timezone
function getLocalTimeString(utcOffsetSeconds) {
  const localDate = new Date(new Date().getTime() + (new Date().getTimezoneOffset() * 60000) + (utcOffsetSeconds * 1000));
  const options = { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return localDate.toLocaleDateString('en-US', options);
}

// Show error toast
function showError(message) {
  errorMessage.textContent = message;
  errorToast.classList.remove("hidden");
  // Automatically hide after 5 seconds
  setTimeout(() => {
    errorToast.classList.add("hidden");
  }, 5000);
}

// Debounce helper
let debounceTimeout;
function debounce(func, delay) {
  return (...args) => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => func(...args), delay);
  };
}

// ==========================================
// CORE DATA FETCHING FUNCTION
// ==========================================
async function fetchWeatherData(lat, lon, cityName, countryName) {
  loadingOverlay.classList.remove("hidden");
  favoriteBtn.disabled = true;
  
  try {
    // 1. Fetch Weather, Forecast, and Sunrise/Sunset Details
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Weather service not responding.");
    const weatherData = await weatherResponse.json();

    // 2. Fetch Air Quality Metrics (US AQI index)
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`;
    let aqiVal = null;
    try {
      const aqiResponse = await fetch(aqiUrl);
      if (aqiResponse.ok) {
        const aqiData = await aqiResponse.json();
        aqiVal = aqiData.current?.us_aqi || null;
      }
    } catch (e) {
      console.warn("Could not load Air Quality index: ", e);
    }

    // Update state
    state.coordinates = { lat, lon };
    state.currentCity = cityName;
    state.currentCountry = countryName;
    state.weatherData = weatherData;
    state.aqiData = aqiVal;

    // Render components
    renderDashboard();
    
    // Add to Recents list
    addToRecents(cityName, countryName, lat, lon);
  } catch (error) {
    console.error("Error loading weather details: ", error);
    showError(error.message || "Failed to load weather data.");
  } finally {
    loadingOverlay.classList.add("hidden");
    favoriteBtn.disabled = false;
  }
}

// ==========================================
// UI RENDERING METHODS
// ==========================================
function renderDashboard() {
  const current = state.weatherData.current;
  const hourly = state.weatherData.hourly;
  const daily = state.weatherData.daily;
  
  const isDay = current.is_day === 1;
  const wmoInfo = getWeatherInfo(current.weather_code, isDay);

  // 1. Background Theme Transition
  document.body.className = wmoInfo.bodyClass;

  // 2. Set Favorite Button state
  const isFav = state.favorites.some(f => f.name.toLowerCase() === state.currentCity.toLowerCase() && f.country === state.currentCountry);
  if (isFav) {
    favoriteBtn.classList.add("active");
    favoriteBtn.querySelector("i").className = "fa-solid fa-star";
  } else {
    favoriteBtn.classList.remove("active");
    favoriteBtn.querySelector("i").className = "fa-regular fa-star";
  }

  // 3. Location, Date & Time Info
  locationName.textContent = `${state.currentCity}, ${state.currentCountry}`;
  localDateTime.textContent = getLocalTimeString(state.weatherData.utc_offset_seconds);

  // 4. Large Weather display
  currentTemp.textContent = convertTemp(current.temperature_2m);
  weatherCondition.textContent = wmoInfo.description;
  weatherIconContainer.innerHTML = wmoInfo.icon;
  
  todayMaxTemp.textContent = `${convertTemp(daily.temperature_2m_max[0])}°`;
  todayMinTemp.textContent = `${convertTemp(daily.temperature_2m_min[0])}°`;

  // 5. Grid Metrics
  feelsLikeVal.textContent = `${convertTemp(current.apparent_temperature)}°${state.unit}`;
  humidityVal.textContent = `${current.relative_humidity_2m}%`;
  windVal.textContent = `${current.wind_speed_10m} km/h (${getWindDirection(current.wind_direction_10m)})`;
  
  const uvMax = daily.uv_index_max[0];
  uvVal.textContent = `${uvMax.toFixed(1)} (${getUvStatus(uvMax)})`;

  // Air Quality display
  if (state.aqiData !== null) {
    const aqiMeta = getAqiStatus(state.aqiData);
    aqiBadge.textContent = `${aqiMeta.label} (${state.aqiData})`;
    aqiBadge.className = `aqi-badge ${aqiMeta.class}`;
    // Clamp to 500 scale for UI bar percentage
    const aqiPercent = Math.min((state.aqiData / 300) * 100, 100);
    aqiProgress.style.width = `${aqiPercent}%`;
    aqiProgress.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue(`--${aqiMeta.class === 'status-fair' ? 'info-color' : aqiMeta.class === 'status-poor' ? 'danger-color' : aqiMeta.class === 'status-good' ? 'success-color' : 'warning-color'}`).trim() || '#fff';
  } else {
    aqiBadge.textContent = "N/A";
    aqiBadge.className = "aqi-badge status-good";
    aqiProgress.style.width = "0%";
  }

  // Sunrise / Sunset
  sunriseVal.textContent = formatTime(daily.sunrise[0]);
  sunsetVal.textContent = formatTime(daily.sunset[0]);

  // 6. Hourly Forecast (Render next 24 Hours)
  hourlyContainer.innerHTML = "";
  const currentHourIndex = new Date(current.time).getHours();
  
  // We display 24 hours of data starting from the current hour
  for (let i = 0; i < 24; i++) {
    const timeVal = hourly.time[i];
    const tempVal = hourly.temperature_2m[i];
    const probVal = hourly.precipitation_probability[i];
    const wCode = hourly.weather_code[i];

    const hDate = new Date(timeVal);
    let displayHour = hDate.toLocaleTimeString([], { hour: '2-digit', hour12: true });
    
    // If it's the current hour, display "Now"
    if (i === 0) displayHour = "Now";

    const hIsDay = hDate.getHours() >= 6 && hDate.getHours() < 20;
    const hWmo = getWeatherInfo(wCode, hIsDay);

    const hourCard = document.createElement("div");
    hourCard.className = "hourly-item";
    hourCard.innerHTML = `
      <span class="hourly-time">${displayHour}</span>
      <div class="hourly-icon">${hWmo.icon}</div>
      <span class="hourly-temp">${convertTemp(tempVal)}°</span>
      ${probVal > 0 ? `<span class="hourly-rain"><i class="fa-solid fa-droplet"></i> ${probVal}%</span>` : ""}
    `;
    hourlyContainer.appendChild(hourCard);
  }

  // 7. Render 7-day Weekly Forecast
  dailyContainer.innerHTML = "";
  // Find global min/max for the whole week to calibrate temperature spans
  const weekMaxs = daily.temperature_2m_max;
  const weekMins = daily.temperature_2m_min;
  const globalMax = Math.max(...weekMaxs);
  const globalMin = Math.min(...weekMins);
  const globalRange = globalMax - globalMin || 1;

  for (let i = 0; i < 7; i++) {
    const dateStr = daily.time[i];
    const wCode = daily.weather_code[i];
    const minT = daily.temperature_2m_min[i];
    const maxT = daily.temperature_2m_max[i];

    const dDate = new Date(dateStr);
    let dayLabel = dDate.toLocaleDateString("en-US", { weekday: "short" });
    
    if (i === 0) dayLabel = "Today";

    const dWmo = getWeatherInfo(wCode, true); // Assume day for forecast rows
    
    // Calculate slider layout matching Apple iOS weather
    const leftPercent = ((minT - globalMin) / globalRange) * 100;
    const widthPercent = ((maxT - minT) / globalRange) * 100;

    const row = document.createElement("div");
    row.className = "daily-row";
    row.innerHTML = `
      <span class="daily-day">${dayLabel}</span>
      <div class="daily-cond-icon">
        <div class="daily-row-icon">${dWmo.icon}</div>
        <span class="daily-status">${dWmo.description}</span>
      </div>
      <div class="daily-temps">
        <span class="daily-temp-low">${convertTemp(minT)}°</span>
        <div class="temp-bar-wrapper">
          <div class="temp-bar-fill" style="left: ${leftPercent}%; width: ${widthPercent}%;"></div>
        </div>
        <span class="daily-temp-high">${convertTemp(maxT)}°</span>
      </div>
    `;
    dailyContainer.appendChild(row);
  }
}

// Render Saved Favorites list
function renderFavorites() {
  favoritesList.innerHTML = "";
  if (state.favorites.length === 0) {
    favoritesList.innerHTML = `<p class="empty-state">No favorites saved yet. Click the star icon on any city to save it.</p>`;
    return;
  }

  state.favorites.forEach((fav) => {
    const item = document.createElement("div");
    item.className = "favorite-item";
    
    const isDay = fav.isDay === undefined ? true : fav.isDay;
    const fWmo = getWeatherInfo(fav.iconWmo || 0, isDay);
    
    item.innerHTML = `
      <div class="fav-info">
        <span class="fav-city">${fav.name}</span>
        <span class="fav-country">${fav.country}</span>
      </div>
      <div class="fav-weather">
        <span class="fav-temp">${convertTemp(fav.temp)}°</span>
        <div class="fav-icon">${fWmo.icon}</div>
        <button class="remove-fav-btn" title="Remove from favorites"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    // Click on item body loads the city weather
    item.addEventListener("click", (e) => {
      if (e.target.closest(".remove-fav-btn")) return;
      fetchWeatherData(fav.lat, fav.lon, fav.name, fav.country);
    });

    // Delete favorite event
    item.querySelector(".remove-fav-btn").addEventListener("click", () => {
      removeFromFavorites(fav.name, fav.country);
    });

    favoritesList.appendChild(item);
  });
}

// Render Recents list
function renderRecents() {
  recentsList.innerHTML = "";
  if (state.recents.length === 0) {
    recentsList.innerHTML = `<p class="empty-state">No recent searches.</p>`;
    return;
  }

  state.recents.forEach((rec) => {
    const item = document.createElement("div");
    item.className = "recent-item";
    item.innerHTML = `
      <div class="rec-info">
        <span class="rec-city">${rec.name}</span>
        <span class="rec-country">${rec.country}</span>
      </div>
      <button class="remove-rec-btn" title="Remove history"><i class="fa-solid fa-xmark"></i></button>
    `;

    // Load recent city weather
    item.addEventListener("click", (e) => {
      if (e.target.closest(".remove-rec-btn")) return;
      fetchWeatherData(rec.lat, rec.lon, rec.name, rec.country);
    });

    // Remove from recent lists
    item.querySelector(".remove-rec-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      removeFromRecents(rec.name, rec.country);
    });

    recentsList.appendChild(item);
  });
}

// ==========================================
// STATE MUTATORS
// ==========================================
function toggleFavorite() {
  const isFav = state.favorites.some(f => f.name.toLowerCase() === state.currentCity.toLowerCase() && f.country === state.currentCountry);
  if (isFav) {
    removeFromFavorites(state.currentCity, state.currentCountry);
  } else {
    // Add current to favorites
    const favObj = {
      name: state.currentCity,
      country: state.currentCountry,
      lat: state.coordinates.lat,
      lon: state.coordinates.lon,
      temp: state.weatherData?.current?.temperature_2m || 0,
      iconWmo: state.weatherData?.current?.weather_code || 0,
      isDay: state.weatherData?.current?.is_day === 1
    };
    state.favorites.push(favObj);
    localStorage.setItem("skyflow_favorites", JSON.stringify(state.favorites));
    renderFavorites();
    renderDashboard();
  }
}

function removeFromFavorites(cityName, countryName) {
  state.favorites = state.favorites.filter(
    (f) => !(f.name.toLowerCase() === cityName.toLowerCase() && f.country === countryName)
  );
  localStorage.setItem("skyflow_favorites", JSON.stringify(state.favorites));
  renderFavorites();
  // Update dashboard star icon
  if (state.currentCity.toLowerCase() === cityName.toLowerCase() && state.currentCountry === countryName) {
    renderDashboard();
  }
}

function addToRecents(name, country, lat, lon) {
  // Remove duplicate
  state.recents = state.recents.filter(
    (r) => !(r.name.toLowerCase() === name.toLowerCase() && r.country === country)
  );
  // Add to start of array
  state.recents.unshift({ name, country, lat, lon });
  // Limit to 5 entries
  if (state.recents.length > 5) state.recents.pop();
  localStorage.setItem("skyflow_recents", JSON.stringify(state.recents));
  renderRecents();
}

function removeFromRecents(name, country) {
  state.recents = state.recents.filter(
    (r) => !(r.name.toLowerCase() === name.toLowerCase() && r.country === country)
  );
  localStorage.setItem("skyflow_recents", JSON.stringify(state.recents));
  renderRecents();
}

// ==========================================
// SEARCH & AUTOCOMPLETE FUNCTIONALITY
// ==========================================
async function fetchCitySuggestions(query) {
  if (query.trim().length < 2) {
    autocompleteDropdown.innerHTML = "";
    autocompleteDropdown.classList.add("hidden");
    clearSearchBtn.classList.add("hidden");
    return;
  }
  
  clearSearchBtn.classList.remove("hidden");

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Geocoding failed");
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      autocompleteDropdown.innerHTML = `<div class="autocomplete-item"><i class="fa-solid fa-circle-info"></i> No results found</div>`;
      autocompleteDropdown.classList.remove("hidden");
      return;
    }

    autocompleteDropdown.innerHTML = "";
    data.results.forEach((city) => {
      const item = document.createElement("div");
      item.className = "autocomplete-item";
      const region = city.admin1 ? `${city.admin1}, ` : "";
      const countryCode = city.country_code ? city.country_code.toUpperCase() : city.country || "";
      
      item.innerHTML = `
        <i class="fa-solid fa-location-dot"></i>
        <span><strong>${city.name}</strong>, ${region}${countryCode}</span>
      `;

      item.addEventListener("click", () => {
        cityInput.value = "";
        autocompleteDropdown.innerHTML = "";
        autocompleteDropdown.classList.add("hidden");
        clearSearchBtn.classList.add("hidden");
        fetchWeatherData(city.latitude, city.longitude, city.name, countryCode);
      });

      autocompleteDropdown.appendChild(item);
    });
    autocompleteDropdown.classList.remove("hidden");
  } catch (error) {
    console.error("Suggestions error: ", error);
  }
}

// ==========================================
// BROWSER GEOLOCATION API
// ==========================================
function handleGeolocation() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by your browser.");
    return;
  }

  loadingOverlay.classList.remove("hidden");
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      
      // Try to resolve lat/lon to a readable city name using reverse geocoding.
      // Open-Meteo doesn't provide a direct reverse geocoding endpoint, but we can set default name
      // or query a free reverse geocoding API like OpenStreetMap Nominatim.
      let name = "Current Location";
      let country = "GPS";
      try {
        const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=en`;
        const revResponse = await fetch(revUrl, {
          headers: { "User-Agent": "SkyFlowWeatherApp/1.0" }
        });
        if (revResponse.ok) {
          const revData = await revResponse.json();
          name = revData.address?.city || revData.address?.town || revData.address?.village || revData.address?.suburb || "Current Location";
          country = revData.address?.country_code ? revData.address.country_code.toUpperCase() : "GPS";
        }
      } catch (e) {
        console.warn("Reverse lookup failed, falling back to coordinate names: ", e);
      }
      
      fetchWeatherData(lat, lon, name, country);
    },
    (error) => {
      loadingOverlay.classList.add("hidden");
      let errMsg = "Unable to retrieve your location.";
      if (error.code === error.PERMISSION_DENIED) {
        errMsg = "Location access denied. Please enable GPS permissions.";
      }
      showError(errMsg);
    }
  );
}

// ==========================================
// EVENT LISTENERS REGISTER
// ==========================================
cityInput.addEventListener("input", debounce((e) => {
  fetchCitySuggestions(e.target.value);
}, 300));

// Close dropdown on click outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    autocompleteDropdown.classList.add("hidden");
  }
});

// Clear input field button
clearSearchBtn.addEventListener("click", () => {
  cityInput.value = "";
  autocompleteDropdown.innerHTML = "";
  autocompleteDropdown.classList.add("hidden");
  clearSearchBtn.classList.add("hidden");
});

// GPS button
gpsBtn.addEventListener("click", handleGeolocation);

// Unit conversion toggle
unitToggle.addEventListener("change", (e) => {
  state.unit = e.target.checked ? "F" : "C";
  // Redraw dashboards/favorites with fresh converted units
  if (state.weatherData) renderDashboard();
  renderFavorites();
});

// Star Favorite button click
favoriteBtn.addEventListener("click", toggleFavorite);

// Close error toast button
closeErrorBtn.addEventListener("click", () => {
  errorToast.classList.add("hidden");
});

// ==========================================
// INITIAL SETUP
// ==========================================
function init() {
  renderFavorites();
  renderRecents();
  
  // Set default city New York on first load
  fetchWeatherData(
    state.coordinates.lat,
    state.coordinates.lon,
    state.currentCity,
    state.currentCountry
  );
}

window.addEventListener("DOMContentLoaded", init);
