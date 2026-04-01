import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; // for Vite
console.log('API_KEY in service:', API_KEY);
const BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export const fetchWeather = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'City not found');
  }
};

// Process 3‑hourly data into daily averages
export const processForecast = (data) => {
  const dailyTemps = {};

  data.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]; // YYYY-MM-DD
    if (!dailyTemps[date]) {
      dailyTemps[date] = [];
    }
    dailyTemps[date].push(item.main.temp);
  });

  const result = Object.keys(dailyTemps).map((date) => {
    const temps = dailyTemps[date];
    const avgTemp = temps.reduce((a, b) => a + b) / temps.length;
    return { date, temp: avgTemp };
  });

  return result.slice(0, 7); // keep up to 7 days
};