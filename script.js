const apiKey = "da72441920863a82c0e2576023f7c233"; // Your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("weather");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    alert("Please enter a city name");
  }
});

function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => displayWeather(data))
    .catch(err => console.error("Error fetching data:", err));
}

function displayWeather(data) {
  if (data.cod !== 200) {
    alert("City not found!");
    return;
  }

  document.getElementById("city").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temp").textContent = `${data.main.temp}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
  document.getElementById("details").textContent = 
    `Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s`;
  document.getElementById("icon").src = 
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  weatherDiv.classList.remove("hidden");
}
