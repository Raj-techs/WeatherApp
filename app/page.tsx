'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, MapPin, Cloud, Sun, Moon, Navigation } from 'lucide-react';
import WeatherCard from './components/WeatherCard';
import WeatherTable from './components/WeatherTable';
import ForecastCard from './components/ForecastCard';
import SkeletonLoader from './components/SkeletonLoader';
import { getCoordinates, getWeatherData, getWeatherCondition } from './utils/weatherApi';
import { WeatherResponse, CityWeather } from './types/weather';

// Sample cities for the table (in production, you'd fetch these from an API)
const SAMPLE_CITIES: CityWeather[] = [
  { city: 'London', temperature: 15, condition: 'Cloudy', humidity: 78, windspeed: 12 },
  { city: 'New York', temperature: 22, condition: 'Clear sky', humidity: 65, windspeed: 8 },
  { city: 'Tokyo', temperature: 18, condition: 'Partly cloudy', humidity: 72, windspeed: 10 },
  { city: 'Paris', temperature: 16, condition: 'Light rain', humidity: 85, windspeed: 6 },
  { city: 'Sydney', temperature: 25, condition: 'Clear sky', humidity: 60, windspeed: 15 },
  { city: 'Berlin', temperature: 14, condition: 'Overcast', humidity: 82, windspeed: 11 },
  { city: 'Mumbai', temperature: 32, condition: 'Humid', humidity: 78, windspeed: 7 },
  { city: 'Dubai', temperature: 38, condition: 'Clear sky', humidity: 45, windspeed: 5 },
  { city: 'Singapore', temperature: 31, condition: 'Thunderstorm', humidity: 84, windspeed: 20 },
  { city: 'Toronto', temperature: 12, condition: 'Snow', humidity: 75, windspeed: 18 },
  { city: 'São Paulo', temperature: 28, condition: 'Partly cloudy', humidity: 68, windspeed: 9 },
  { city: 'Moscow', temperature: 5, condition: 'Snow', humidity: 80, windspeed: 14 },
  { city: 'Cairo', temperature: 35, condition: 'Clear sky', humidity: 30, windspeed: 6 },
  { city: 'Beijing', temperature: 20, condition: 'Foggy', humidity: 70, windspeed: 12 },
  { city: 'Mexico City', temperature: 24, condition: 'Clear sky', humidity: 55, windspeed: 8 },
  { city: 'Los Angeles', temperature: 26, condition: 'Clear sky', humidity: 58, windspeed: 7 },
  { city: 'Madrid', temperature: 19, condition: 'Partly cloudy', humidity: 62, windspeed: 10 },
  { city: 'Rome', temperature: 21, condition: 'Clear sky', humidity: 65, windspeed: 6 },
  { city: 'Bangkok', temperature: 34, condition: 'Rainy', humidity: 82, windspeed: 5 },
  { city: 'Seoul', temperature: 17, condition: 'Cloudy', humidity: 73, windspeed: 13 },
  { city: 'Istanbul', temperature: 23, condition: 'Partly cloudy', humidity: 67, windspeed: 9 },
  { city: 'Jakarta', temperature: 33, condition: 'Thunderstorm', humidity: 86, windspeed: 11 },
  { city: 'Lagos', temperature: 30, condition: 'Cloudy', humidity: 80, windspeed: 8 },
  { city: 'Buenos Aires', temperature: 27, condition: 'Clear sky', humidity: 63, windspeed: 15 },
  { city: 'Kolkata', temperature: 33, condition: 'Humid', humidity: 79, windspeed: 6 },
];

export default function Home() {
  const [searchCity, setSearchCity] = useState('');
  const [currentCity, setCurrentCity] = useState('London');
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [darkMode, setDarkMode] = useState(false);
  const [cities] = useState<CityWeather[]>(SAMPLE_CITIES);

  const fetchWeather = useCallback(async (city: string) => {
    try {
      setLoading(true);
      setError('');
      
      const coords = await getCoordinates(city);
      if (!coords) {
        setError('City not found');
        return;
      }
      
      const data = await getWeatherData(coords.latitude, coords.longitude);
      setWeatherData(data);
      setCurrentCity(coords.name);
    } catch (err) {
      setError('Failed to fetch weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          const city = data.address.city || data.address.town || data.address.village;
          await fetchWeather(city || 'London');
        } catch (err) {
          setError('Failed to get your location');
          await fetchWeather('London');
        }
      },
      async () => {
        setError('Unable to retrieve your location');
        await fetchWeather('London');
      }
    );
  };

  useEffect(() => {
    fetchWeather('London');
  }, [fetchWeather]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      fetchWeather(searchCity.trim());
      setSearchCity('');
    }
  };

  const forecastDays = weatherData?.daily?.time?.slice(0, 5) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Cloud className="w-8 h-8 text-blue-500" />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Weather Forecast
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow hover:shadow-md transition-all"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
            
            <button
              onClick={getLocation}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Use My Location
            </button>
          </div>
        </header>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search for a city..."
              className="block w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <button
              type="submit"
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              <Search className="h-5 w-5 text-blue-500 hover:text-blue-600" />
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 animate-fade-in">
            {error}
          </div>
        )}

        {/* Main Weather Display */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <SkeletonLoader />
          ) : weatherData ? (
            <>
              {/* Current Weather Card */}
              <div className="mb-8 animate-fade-in">
                <WeatherCard
                  city={currentCity}
                  temperature={weatherData.current_weather.temperature}
                  weathercode={weatherData.current_weather.weathercode}
                  windspeed={weatherData.current_weather.windspeed}
                  unit={unit}
                  onUnitToggle={() => setUnit(unit === 'C' ? 'F' : 'C')}
                />
              </div>

              {/* 5-Day Forecast */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                  5-Day Forecast
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {forecastDays.map((date, index) => (
                    <ForecastCard
                      key={date}
                      date={date}
                      maxTemp={weatherData.daily.temperature_2m_max[index]}
                      minTemp={weatherData.daily.temperature_2m_min[index]}
                      weathercode={weatherData.daily.weathercode[index]}
                      unit={unit}
                    />
                  ))}
                </div>
              </div>

              {/* Weather Table */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                  World Cities Weather
                </h2>
                <WeatherTable cities={cities} unit={unit} />
              </div>
            </>
          ) : null}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-gray-600 dark:text-gray-400">
          <p>Weather data provided by Open-Meteo API</p>
          <p className="text-sm mt-2">Built with Next.js, TypeScript, and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}