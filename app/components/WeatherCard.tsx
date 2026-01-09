import React from 'react';
import { Cloud, Wind, Droplets, Thermometer, MapPin } from 'lucide-react';
import { getWeatherCondition } from '../utils/weatherApi';

interface WeatherCardProps {
  city: string;
  temperature: number;
  weathercode: number;
  windspeed: number;
  humidity?: number;
  unit: 'C' | 'F';
  onUnitToggle: () => void;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  city,
  temperature,
  weathercode,
  windspeed,
  humidity = 65,
  unit,
  onUnitToggle
}) => {
  const tempInF = (temp: number) => (temp * 9/5) + 32;
  const displayTemp = unit === 'C' ? temperature : tempInF(temperature);
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{city}</h2>
          </div>
          <div className="flex items-center gap-4">
            <Thermometer className="w-6 h-6 text-red-500" />
            <span className="text-4xl font-bold text-gray-800 dark:text-white">
              {displayTemp.toFixed(1)}°{unit}
            </span>
            <button
              onClick={onUnitToggle}
              className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              °{unit === 'C' ? 'F' : 'C'}
            </button>
          </div>
        </div>
        <Cloud className="w-12 h-12 text-gray-400 dark:text-gray-300" />
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <Cloud className="w-4 h-4" />
            Condition
          </span>
          <span className="font-medium text-gray-800 dark:text-white">
            {getWeatherCondition(weathercode)}
          </span>
        </div>
        
        <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <Wind className="w-4 h-4" />
            Wind Speed
          </span>
          <span className="font-medium text-gray-800 dark:text-white">
            {windspeed.toFixed(1)} km/h
          </span>
        </div>
        
        <div className="flex items-center justify-between py-2">
          <span className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <Droplets className="w-4 h-4" />
            Humidity
          </span>
          <span className="font-medium text-gray-800 dark:text-white">
            {humidity}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;