const WeatherDisplay = ({ city, currentTemp, condition }) => {
  if (!city) return null;

  return (
    <div className="weather-display">
      <h2>{city}</h2>
      <p>Temperature: {currentTemp} °C</p>
      <p>Condition: {condition}</p>
    </div>
  );
};

export default WeatherDisplay;