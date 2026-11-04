// Los datos se piden a /api/clima (api/clima.js), una función de Vercel que guarda
// la API key de OpenWeatherMap. La clave no está en este archivo a propósito.

async function getWeather() {

  const city =
    document.getElementById("cityInput").value.trim();

  const errorMessage =
    document.getElementById("errorMessage");

  errorMessage.innerText = "";

  if (!city) {
    errorMessage.innerText = "Please enter a city";
    return;
  }

  try {

    const res = await fetch(
      `/api/clima?tipo=actual&ciudad=${encodeURIComponent(city)}`
    );

    if (res.status === 404) {

      errorMessage.innerText = "City not found";

      return;
    }

    if (!res.ok) {

      errorMessage.innerText = "Error loading weather data";

      return;
    }

    const data = await res.json();

    document
      .getElementById("weatherCard")
      .classList.remove("hidden");

    document.getElementById("cityName").innerText =
      data.name;

    document.getElementById("temperature").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      `${data.main.humidity}%`;

    // La API devuelve el viento en m/s (units=metric): x 3.6 lo pasa a km/h
    document.getElementById("wind").innerText =
      `${Math.round(data.wind.speed * 3.6)} km/h`;

    document.getElementById("feelsLike").innerText =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    getForecast(city);

  } catch (error) {

    errorMessage.innerText =
      "Error loading weather data";
  }
}

async function getForecast(city) {

  try {

    const res = await fetch(
      `/api/clima?tipo=pronostico&ciudad=${encodeURIComponent(city)}`
    );

    if (!res.ok) {
      return;
    }

    const data = await res.json();

    renderForecast(data);

  } catch (error) {
    console.error("Error fetching forecast:", error);
  }
}

function renderForecast(data) {

  const daily = {};

  data.list.forEach((item) => {

    const date = item.dt_txt.split(" ")[0];

    if (!daily[date]) {
      daily[date] = {
        date,
        temp: item.main.temp,
        icon: item.weather[0].icon,
        description: item.weather[0].description
      };
    }
  });

  const days = Object.values(daily).slice(0, 5);

  const container = document.getElementById("forecastContainer");

  container.classList.remove("hidden");

  container.innerHTML = days.map((day) => `
    <div class="forecast-card">
      <p>${day.date}</p>
      <img src="https://openweathermap.org/img/wn/${day.icon}@2x.png" alt="${day.description}">
      <p>${Math.round(day.temp)}°C</p>
    </div>
  `).join("");
}