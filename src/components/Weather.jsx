import React, { useState } from 'react';
import styles from './weather.module.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const API = '0534206d59e0579ee6d2f584ca17f93b';

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const handleGetWeather = async () => {
    if (!city.trim()) {
      setError('Пожалуйста, введите город');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric&lang=ru`
      );
      if (!response.ok) {
        throw new Error('Город не найден или ошибка запроса');
      }
      const data = await response.json();
      setWeather({
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.weather}>
      <input
        type="text"
        value={city}
        onChange={handleCityChange}
        placeholder="Введите город"
      />
      <button onClick={handleGetWeather} disabled={loading || !city.trim()}>
        {loading ? 'Загрузка...' : 'Получить погоду'}
      </button>
      {error && <p className={styles.error}>{error}</p>}
      {weather && (
        <div className={styles.weatherInfo}>
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt="icon"
            className={styles.weatherIcon}
          />
          <p>Температура: {weather.temperature}°C</p>
          <p>Описание: {weather.description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;