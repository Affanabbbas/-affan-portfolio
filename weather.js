(() => {
  'use strict';

  const widget = document.querySelector('#affan-weather');
  if (!widget) return;

  const temperatureNode = widget.querySelector('[data-weather-temperature]');
  const conditionNode = widget.querySelector('[data-weather-condition]');
  const iconNode = widget.querySelector('[data-weather-icon]');
  const feelsNode = widget.querySelector('[data-weather-feels]');
  const timeNode = widget.querySelector('[data-weather-time]');
  const dateNode = widget.querySelector('[data-weather-date]');
  const unitButtons = [...widget.querySelectorAll('[data-weather-unit]')];
  const statusNode = widget.querySelector('[data-weather-status]');

  const LOCATION_NAME = 'Multan';
  const COUNTRY_CODE = 'PK';
  const WEATHER_REFRESH_MS = 15 * 60 * 1000;

  let location = null;
  let latestWeather = null;
  let selectedUnit = 'C';
  let refreshTimer = null;
  let clockTimer = null;

  const weatherDescriptions = {
    0: ['Clear sky', '☀️'],
    1: ['Mainly clear', '🌤️'],
    2: ['Partly cloudy', '⛅'],
    3: ['Overcast', '☁️'],
    45: ['Fog', '🌫️'],
    48: ['Depositing rime fog', '🌫️'],
    51: ['Light drizzle', '🌦️'],
    53: ['Drizzle', '🌦️'],
    55: ['Dense drizzle', '🌧️'],
    56: ['Light freezing drizzle', '🌧️'],
    57: ['Freezing drizzle', '🌧️'],
    61: ['Slight rain', '🌦️'],
    63: ['Moderate rain', '🌧️'],
    65: ['Heavy rain', '🌧️'],
    66: ['Light freezing rain', '🌧️'],
    67: ['Heavy freezing rain', '🌧️'],
    71: ['Slight snow', '🌨️'],
    73: ['Moderate snow', '🌨️'],
    75: ['Heavy snow', '❄️'],
    77: ['Snow grains', '🌨️'],
    80: ['Slight rain showers', '🌦️'],
    81: ['Rain showers', '🌧️'],
    82: ['Violent rain showers', '⛈️'],
    85: ['Slight snow showers', '🌨️'],
    86: ['Heavy snow showers', '❄️'],
    95: ['Thunderstorm', '⛈️'],
    96: ['Thunderstorm with hail', '⛈️'],
    99: ['Thunderstorm with heavy hail', '⛈️']
  };

  function setStatus(message, isError = false) {
    if (!statusNode) return;
    statusNode.textContent = message;
    statusNode.hidden = !message;
    widget.classList.toggle('weather-error', isError);
  }

  function formatTemperature(value) {
    if (!Number.isFinite(value)) return '--°';
    const converted = selectedUnit === 'F' ? (value * 9 / 5) + 32 : value;
    return `${Math.round(converted)}°${selectedUnit}`;
  }

  function renderWeather() {
    if (!latestWeather) return;

    const current = latestWeather.current;
    const description = weatherDescriptions[current.weather_code] || ['Current conditions', '🌤️'];

    temperatureNode.textContent = formatTemperature(current.temperature_2m);
    conditionNode.textContent = description[0];
    iconNode.textContent = description[1];
    feelsNode.textContent = `Feels like ${formatTemperature(current.apparent_temperature)}`;
    widget.classList.toggle('weather-night', current.is_day === 0);
    setStatus('');
  }

  function renderClock() {
    if (!location?.timezone) return;

    const now = new Date();
    try {
      timeNode.textContent = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: location.timezone
      }).format(now);

      dateNode.textContent = new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        timeZone: location.timezone
      }).format(now);
    } catch (error) {
      console.warn('Could not format Multan local time:', error);
      timeNode.textContent = '--:--';
      dateNode.textContent = 'Pakistan';
    }
  }

  async function fetchLocation() {
    const params = new URLSearchParams({
      name: LOCATION_NAME,
      count: '5',
      language: 'en',
      format: 'json',
      countryCode: COUNTRY_CODE
    });

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
    if (!response.ok) throw new Error(`Location lookup failed (${response.status})`);

    const data = await response.json();
    const result = data.results?.find(item => item.country_code === COUNTRY_CODE && item.name.toLowerCase() === 'multan')
      || data.results?.find(item => item.country_code === COUNTRY_CODE);

    if (!result) throw new Error('Multan, Pakistan could not be found.');

    return {
      latitude: result.latitude,
      longitude: result.longitude,
      timezone: result.timezone || 'Asia/Karachi',
      name: result.name,
      admin1: result.admin1 || 'Punjab',
      country: result.country || 'Pakistan'
    };
  }

  async function fetchWeather() {
    if (!location) location = await fetchLocation();

    const params = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',
      temperature_unit: 'celsius',
      wind_speed_unit: 'kmh',
      timezone: 'auto'
    });

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) throw new Error(`Weather request failed (${response.status})`);

    const data = await response.json();
    if (!data.current || !Number.isFinite(data.current.temperature_2m)) {
      throw new Error('Weather data is temporarily unavailable.');
    }

    latestWeather = data;
    renderWeather();
    renderClock();
  }

  unitButtons.forEach(button => {
    button.addEventListener('click', () => {
      selectedUnit = button.dataset.weatherUnit;
      unitButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderWeather();
    });
  });

  async function refresh() {
    try {
      setStatus('Updating weather…');
      await fetchWeather();
    } catch (error) {
      console.error('Weather widget:', error);
      setStatus('Weather temporarily unavailable', true);
      if (!latestWeather) {
        temperatureNode.textContent = '--°';
        conditionNode.textContent = 'Unable to load';
        iconNode.textContent = '🌥️';
        feelsNode.textContent = 'Please try again later';
      }
    }
  }

  refresh();
  refreshTimer = window.setInterval(refresh, WEATHER_REFRESH_MS);
  clockTimer = window.setInterval(renderClock, 60 * 1000);

  window.addEventListener('pagehide', () => {
    if (refreshTimer) window.clearInterval(refreshTimer);
    if (clockTimer) window.clearInterval(clockTimer);
  }, { once: true });
})();
