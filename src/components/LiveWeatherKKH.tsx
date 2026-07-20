'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, Snowflake, Wind, MapPin, AlertTriangle, Navigation, Mountain } from 'lucide-react';
import Interactive360Preview from './Interactive360Preview';

interface WeatherData {
  temp: number;
  weatherCode: number;
  windSpeed: number;
  name: string;
  region: string;
  kkhStatus: 'Open' | 'Caution' | 'Closed';
  statusReason?: string;
}

const locations = [
  { name: 'Hunza', region: 'Gilgit-Baltistan', lat: 36.3167, lon: 74.6500, status: 'Open' },
  { name: 'Skardu', region: 'Baltistan', lat: 35.2971, lon: 75.6333, status: 'Open' },
  { name: 'Ghizer', region: 'Gilgit-Baltistan', lat: 36.1736, lon: 73.7667, status: 'Caution', reason: 'Occasional rockfall' },
  { name: 'Fairy Meadows', region: 'Diamer', lat: 35.3881, lon: 74.5794, status: 'Caution', reason: 'Jeep track requires care' },
  { name: 'Astore', region: 'Gilgit-Baltistan', lat: 35.3667, lon: 74.8500, status: 'Open' },
  { name: 'Diamer', region: 'Gilgit-Baltistan', lat: 35.4129, lon: 74.0950, status: 'Open' }
];

const getWeatherIcon = (code: number, className: string = "w-10 h-10") => {
  if (code <= 1) return <Sun className={`${className} text-yellow-400`} />;
  if (code <= 3) return <Cloud className={`${className} text-slate-400`} />;
  if (code <= 69) return <CloudRain className={`${className} text-blue-400`} />;
  if (code <= 79) return <Snowflake className={`${className} text-blue-200`} />;
  return <CloudRain className={`${className} text-blue-500`} />;
};

const getWeatherDesc = (code: number) => {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 65) return 'Rain';
  if (code >= 71 && code <= 75) return 'Snow fall';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 85 && code <= 86) return 'Snow showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Variable';
};

export default function LiveWeatherKKH() {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const promises = locations.map(async (loc) => {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`);
          const data = await res.json();
          return {
            name: loc.name,
            region: loc.region,
            temp: data.current.temperature_2m,
            weatherCode: data.current.weather_code,
            windSpeed: data.current.wind_speed_10m,
            kkhStatus: loc.status as 'Open' | 'Caution' | 'Closed',
            statusReason: loc.reason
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
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden" id="weather-kkh-root">
      
      {/* HERO SECTION */}
      <div className="relative h-[60vh] md:h-[50vh] w-full flex items-center justify-center bg-brand-green z-10">
        <img 
          src="https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=2000" 
          alt="Karakoram Highway landscape" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Navigation className="w-5 h-5 text-brand-apricot" />
            <span className="text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/40 backdrop-blur-sm">
              Live Tracker
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black text-brand-green tracking-tight leading-tight mb-4 text-slate-900"
          >
            Karakoram Highway & <br />
            <span className="text-brand-apricot">Live Mountain Weather</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Real-time weather conditions and highway status updates for the major valleys and tourist hubs of Gilgit-Baltistan.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 relative z-20">
        
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 -mt-16 relative z-30">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-black text-brand-green flex items-center gap-3">
                <Mountain className="w-8 h-8 text-brand-apricot" />
                Live Conditions
              </h2>
              <p className="text-slate-500 mt-1">Data updated automatically via Open-Meteo</p>
            </div>
            
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-bold text-slate-700 tracking-wide uppercase">Live Sync Active</span>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-slate-100 rounded-2xl h-48 border border-slate-200"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weatherData.map((data, idx) => (
                <motion.div 
                  key={data.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="bg-white rounded-2xl p-6 border-2 border-slate-100 hover:border-brand-green/30 transition-colors shadow-sm hover:shadow-md relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    {getWeatherIcon(data.weatherCode, "w-32 h-32")}
                  </div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div>
                      <h3 className="text-2xl font-black font-display text-slate-800">{data.name}</h3>
                      <div className="flex items-center gap-1 text-slate-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs font-semibold uppercase tracking-wider">{data.region}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl font-black text-brand-green tracking-tighter">
                        {Math.round(data.temp)}°<span className="text-2xl text-slate-400">C</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-6 relative z-10 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {getWeatherIcon(data.weatherCode, "w-8 h-8")}
                    <div>
                      <span className="block text-sm font-bold text-slate-700">{getWeatherDesc(data.weatherCode)}</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                        <Wind className="w-3 h-3" /> Wind: {data.windSpeed} km/h
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 relative z-10 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">KKH / Route Status</span>
                    
                    {data.kkhStatus === 'Open' ? (
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200">Open & Clear</span>
                    ) : data.kkhStatus === 'Caution' ? (
                      <div className="flex items-center gap-2 group/tooltip relative">
                        <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1 cursor-help">
                          <AlertTriangle className="w-3 h-3" /> Caution
                        </span>
                        {/* Tooltip */}
                        <div className="absolute bottom-full right-0 mb-2 w-48 bg-slate-800 text-white text-xs p-2 rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50">
                          {data.statusReason}
                          <div className="absolute -bottom-1 right-4 w-2 h-2 bg-slate-800 transform rotate-45"></div>
                        </div>
                      </div>
                    ) : (
                      <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full border border-red-200">Closed</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <Interactive360Preview />
        
        <div className="mt-12 bg-slate-800 rounded-3xl p-8 md:p-12 text-center text-white border border-slate-700 shadow-xl overflow-hidden relative">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          <AlertTriangle className="w-12 h-12 text-brand-apricot mx-auto mb-6 relative z-10" />
          <h3 className="text-2xl font-display font-black mb-4 relative z-10">Important Travel Advisory</h3>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed relative z-10">
            Weather conditions in the Karakoram and Himalayas can change rapidly. While the Karakoram Highway (KKH) is generally well-maintained, heavy rains can cause temporary landslides. Always consult with our local guides before embarking on high-altitude treks or long drives.
          </p>
        </div>
      </div>
    </div>
  );
}
