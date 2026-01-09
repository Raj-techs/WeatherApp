import React from 'react';
import { Calendar, Cloud, Thermometer } from 'lucide-react';
import { getWeatherCondition } from '../utils/weatherApi';

interface ForecastCardProps {
  date: string;
  maxTemp: number;
  minTemp: number;
  weathercode: number;
  unit: 'C' | 'F';
}

const ForecastCard: React.FC<ForecastCardProps> = ({
  date,
  maxTemp,
  minTemp,
  weathercode,
  unit
}) => {
  const tempInF = (temp: number) => (temp * 9/5) + 32;
  const displayMax = unit === 'C' ? maxTemp : tempInF(maxTemp);
  const displayMin = unit === 'C' ? minTemp : tempInF(minTemp);
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="w-4 h-4 text-blue-500" />
        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">
          {formatDate(date)}
        </span>
      </div>
      
      <div className="flex items-center justify-center mb-3">
        <Cloud className="w-8 h-8 text-gray-400 dark:text-gray-300" />
      </div>
      
      <div className="text-center mb-2">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Thermometer className="w-4 h-4 text-red-500" />
          <span className="font-bold text-gray-800 dark:text-white">
            {displayMax.toFixed(0)}°{unit}
          </span>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          {getWeatherCondition(weathercode)}
        </div>
      </div>
      
      <div className="text-center text-sm text-gray-600 dark:text-gray-300">
        Min: {displayMin.toFixed(0)}°{unit}
      </div>
    </div>
  );
};

export default ForecastCard;