'use client';

import { useState, FormEvent } from 'react';
import WeatherCard from './components/WeatherCard';

interface WeatherData {
  name: string;
  sys: { country: string };
  main: { temp: number; feels_like: number; humidity: number };
  weather: Array<{ main: string; description: string }>;
  wind: { speed: number };
}

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (!response.ok) {
        throw new Error('City not found');
      }
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-2 drop-shadow-lg">
            ☁️ Weather Now
          </h1>
          <p className="text-white/80 text-lg">Get real-time weather updates for any city</p>
        </div>

        {/* Search Card */}
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/30 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search by city name..."
              className="flex-1 px-6 py-4 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white shadow-lg transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed sm:px-6"
            >
              {loading ? '⏳ Searching...' : '🔍 Search'}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/30 backdrop-blur-md border border-red-200/50 text-white p-5 rounded-2xl mb-6 text-center shadow-lg">
            <p className="font-semibold">❌ {error}</p>
          </div>
        )}

        {/* Weather Card */}
        {weather && <WeatherCard data={weather} />}

        {/* Empty State */}
        {!weather && !error && (
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-12 text-center border border-white/30 shadow-2xl">
            <p className="text-white text-xl font-medium">🌍 Start searching to see the weather</p>
          </div>
        )}
      </div>
    </div>
  );
}
