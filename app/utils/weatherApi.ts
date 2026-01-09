import axios from 'axios';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export const getCoordinates = async (city: string) => {
  try {
    const response = await axios.get(GEOCODING_API, {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });
    
    if (response.data.results && response.data.results.length > 0) {
      return {
        latitude: response.data.results[0].latitude,
        longitude: response.data.results[0].longitude,
        name: response.data.results[0].name
      };
    }
    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};

export const getWeatherData = async (latitude: number, longitude: number) => {
  try {
    const response = await axios.get(WEATHER_API, {
      params: {
        latitude,
        longitude,
        current_weather: true,
        daily: 'weathercode,temperature_2m_max,temperature_2m_min',
        timezone: 'auto'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Weather API error:', error);
    throw error;
  }
};

export const getWeatherCondition = (code: number): string => {
  const conditions: { [key: number]: string } = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return conditions[code] || 'Unknown';
};