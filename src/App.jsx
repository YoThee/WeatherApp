import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import TemperatureChart from './components/TemperatureChart';
import Insights from './components/Insights';
import { fetchWeather, processForecast } from './services/weatherService';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [currentCity, setCurrentCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeather(city);
      const dailyForecast = processForecast(data);
      setCurrentCity(city);
      setForecastData(dailyForecast);
      // Get current weather from the first forecast item (most recent)
      const current = data.list[0];
      setWeatherData({
        city: data.city.name,
        temp: current.main.temp,
        condition: current.weather[0].description,
      });
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🌤️ Weather Trend Planner</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">❌ {error}</p>}
      {weatherData && (
        <>
          <WeatherDisplay
            city={weatherData.city}
            currentTemp={weatherData.temp}
            condition={weatherData.condition}
          />
          <TemperatureChart data={forecastData} />
          <Insights forecast={forecastData} />
        </>
      )}
    </div>
  );
}

export default App;