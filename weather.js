// Replace with your OpenWeatherMap API key
const API_KEY = '83e6d73d5b0201cdc42614e2a583f982';
const CITY = 'San Jose,US';

async function fetchWeather() {
  const display = document.getElementById('weather-display');
  if (!API_KEY || API_KEY.includes('YOUR_API_KEY')) {
    display.innerHTML = '<em>Insert your OpenWeatherMap API key into <code>weather.js</code> to see live data.</em>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(CITY)}&appid=${API_KEY}&units=imperial`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();

    const name = data.name;
    const temp = data.main.temp;
    const desc = data.weather && data.weather[0] ? data.weather[0].description : 'N/A';
    const humidity = data.main.humidity;
    const icon = data.weather && data.weather[0] ? data.weather[0].icon : null;

    let html = `<strong>Current weather in ${name}:</strong> ${temp}°F — ${desc}. Humidity: ${humidity}%`;
    if (icon) {
      const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
      html = `<img src="${iconUrl}" alt="weather icon" style="vertical-align:middle;width:48px;height:48px;margin-right:8px">` + html;
    }

    display.innerHTML = html;
  } catch (err) {
    display.innerHTML = `<span style="color:crimson">Unable to load weather data.</span> ${err.message}`;
    console.error(err);
  }
}

// Run on load
window.addEventListener('DOMContentLoaded', fetchWeather);