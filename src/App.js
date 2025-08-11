import React, { useState } from "react";
import "./App.css";

import sunnyBg from "./assets/sunny.gif";
import cloudyBg from "./assets/cloudy.gif";
import rainBg from "./assets/rain.gif";

const API_KEY = "11e0a75a07630fbe60cab182d5996ff1";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
        setError("");
        updateBackground(data.weather[0].main.toLowerCase());
      } else {
        setWeather(null);
        setError("City not found");
        resetBackground();
      }
    } catch {
      setError("Failed to fetch data");
      resetBackground();
    }
  };

  const updateBackground = (condition) => {
    const body = document.body;

    if (condition.includes("cloud")) {
      body.style.background = `url(${cloudyBg}) no-repeat center center fixed`;
    } else if (condition.includes("rain")) {
      body.style.background = `url(${rainBg}) no-repeat center center fixed`;
    } else if (condition.includes("clear") || condition.includes("sun")) {
      body.style.background = `url(${sunnyBg}) no-repeat center center fixed`;
    } else {
      resetBackground();
    }

    body.style.backgroundSize = "cover";
  };

  const resetBackground = () => {
    const body = document.body;
    body.style.background = "burlywood";
    body.style.backgroundSize = "cover";
  };

  return (
    <div className="container">
      <h1>🌤 Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌥 Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
