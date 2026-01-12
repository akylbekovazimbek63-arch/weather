import React, { useState, useCallback } from 'react';
import styles from './Weather.module.css';

const WEATHER_DATA = {
  "London": { "temp": 15, "description": "Cloudy", "icon": "☁" },
  "Paris": { "temp": 18, "description": "Sunny", "icon": "☀" },
  "Tokyo": { "temp": 22, "description": "Rainy", "icon": "🌧" },
  "Toronto": { "temp": 10, "description": "Snowy", "icon": "❄" },
  "Bishkek": { "temp": -2, "description": "Clear", "icon": "☀️" },
  "Moscow": { "temp": -5, "description": "Cloudy", "icon": "☁️" }
};

function debounce<T extends (...args: any[]) => void>(func: T, delay: number) {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState(false);
  const [city, setCity] = useState('');

  const searchWeather = (text: string) => {
    const term = text.trim();
    if (!term) {
      setWeather(null);
      setError(false);
      return;
    }

    const foundCityKey = Object.keys(WEATHER_DATA).find(
      key => key.toLowerCase() === term.toLowerCase()
    );

    if (foundCityKey) {
      setWeather(WEATHER_DATA[foundCityKey as keyof typeof WEATHER_DATA]);
      setError(false);
    } else {
      setWeather(null);
      setError(true);
    }
  };

  const debouncedSearch = useCallback(
    debounce((val: string) => searchWeather(val), 600),
    []
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
    debouncedSearch(e.target.value);
  };

  return (
    <div className={styles.container}>
      <h1>Прогноз погоды</h1>
      <input
        type="text"
        className={styles.input}
        placeholder="Введите город..."
        value={city}
        onChange={onChange}
      />
      
      {error && <div className={styles.error}>Город не найден!</div>}
      
      {weather && (
        <div className={styles.card}>
          <p className={styles.icon}>{weather.icon}</p>
          <div className={styles.temp}>{weather.temp}°C</div>
          <p className={styles.desc}>{weather.description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;