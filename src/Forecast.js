function Forecast({ forecast }) {
  return (
    <div className="forecast">
      {forecast.map((day, index) => (
        <div key={index} className="forecast-day">
          <p><strong>{index === 0 ? "Today" : new Date(day.date).toDateString()}</strong></p>
          <img src={day.day.condition.icon} alt="icon" />
          <p>{day.day.condition.text}</p>
          <p>Humidity: {day.day.avghumidity}%</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
