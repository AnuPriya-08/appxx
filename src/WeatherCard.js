function WeatherCard({ weather }) {
  const { current, location } = weather;

  return (
    <div className="card">
      <h2>{location.name}, {location.country}</h2>
      <p>{new Date().toLocaleString()}</p>
      <img src={current.condition.icon} alt="icon" />
      <h1>{current.temp_f}°F</h1>
      <p>{current.condition.text}</p>
      <p>Humidity: {current.humidity}%</p>
      <p>Wind: {current.wind_kph} km/h</p>
    </div>
  );
}

export default WeatherCard;
