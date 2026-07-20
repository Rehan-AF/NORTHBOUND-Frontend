'use client';

import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Snowflake, Wind, ThermometerSun } from 'lucide-react';

interface WeatherData {
  temp: number;
  weatherCode: number;
  name: string;
}

const locations = [
  { name: 'Gilgit', lat: 35.9208, lon: 74.3083 },
  { name: 'Skardu', lat: 35.2971, lon: 75.6333 },
  { name: 'Hunza', lat: 36.3167, lon: 74.6500 }
];

const getWeatherIcon = (code: number, className: string = "w-5 h-5") => {
  if (code <= 1) return <Sun className={`${className}`} />;
  if (code <= 3) return <Cloud className={`${className}`} />;
  if (code <= 69) return <CloudRain className={`${className}`} />;
  if (code <= 79) return <Snowflake className={`${className}`} />;
  return <CloudRain className={`${className}`} />;
};

const getWeatherDesc = (code: number) => {
  if (code === 0) return 'Clear';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 65) return 'Rain';
  if (code >= 71 && code <= 75) return 'Snow';
  if (code >= 80 && code <= 82) return 'Showers';
  if (code >= 85 && code <= 86) return 'Snow Showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Variable';
};

export default function LiveWeatherWidget() {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const promises = locations.map(async (loc) => {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,weather_code&timezone=auto`);
          const data = await res.json();
          return {
            name: loc.name,
            temp: data.current.temperature_2m,
            weatherCode: data.current.weather_code,
          };
        });
        
        const results = await Promise.all(promises);
        setWeatherData(results);
      } catch (error) {
        console.error('Failed to fetch weather:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    
    // Refresh every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
      <div className="bg-white rounded-3xl p-5 shadow-xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <>
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100 animate-pulse">
                <div className="flex items-center space-x-3.5">
                  <div className="h-10 w-10 rounded-xl bg-slate-200"></div>
                  <div className="space-y-2">
                    <div className="h-2 w-16 bg-slate-200 rounded"></div>
                    <div className="h-3 w-20 bg-slate-200 rounded"></div>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <div className="h-4 w-12 bg-slate-200 rounded ml-auto"></div>
                  <div className="h-2 w-16 bg-slate-200 rounded ml-auto"></div>
                </div>
              </div>
            ))}
          </>
        ) : (
          weatherData.map((data) => (
            <div key={data.name} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-brand-green-light border border-slate-100 transition-all group cursor-default">
              <div className="flex items-center space-x-3.5">
                <div className="h-10 w-10 rounded-xl bg-brand-green text-white flex items-center justify-center shadow-md">
                  {getWeatherIcon(data.weatherCode, "h-5 w-5")}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Live Forecast</span>
                  <h4 className="font-display font-black text-sm text-brand-green leading-snug">{data.name}</h4>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display font-black text-lg text-brand-green group-hover:text-brand-apricot transition-colors">
                  {Math.round(data.temp)}°C
                </span>
                <span className="text-[9px] text-slate-400 block font-mono leading-none">{getWeatherDesc(data.weatherCode)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
