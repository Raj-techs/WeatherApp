export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  time: string;
}

export interface DailyWeather {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather: CurrentWeather;
  daily: DailyWeather;
}

export interface WeatherData {
  city: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity?: number;
  windspeed: number;
  weathercode: number;
  time: string;
}

export interface CityWeather {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windspeed: number;
}