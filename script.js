const apiKey = "cdfbe878bb92007f7cfbc3297c90fbb6";

async function getWeather() {

  const city =
    document.getElementById("cityInput").value;

  const errorMessage =
    document.getElementById("errorMessage");

  errorMessage.innerText = "";

  try {

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    if (data.cod !== 200) {

      errorMessage.innerText = "City not found";

      return;
    }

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

    document.getElementById("wind").innerText =
      `${data.wind.speed} km/h`;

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
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );

    const data = await res.json();

    if (data.cod !== "200") {
      return;
    }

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