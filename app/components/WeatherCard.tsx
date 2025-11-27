'use client';

interface WeatherData {
  name: string;
  sys: { country: string };
  main: { temp: number; feels_like: number; humidity: number };
  weather: Array<{ main: string; description: string }>;
  wind: { speed: number };
}

interface WeatherCardProps {
  data: WeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].main;
  const feels = Math.round(data.main.feels_like);

  // Get weather emoji
  const getWeatherEmoji = (weatherType: string) => {
    switch (weatherType.toLowerCase()) {
      case 'clear':
        return '☀️';
      case 'clouds':
        return '☁️';
      case 'rain':
        return '🌧️';
      case 'drizzle':
        return '🌦️';
      case 'thunderstorm':
        return '⛈️';
      case 'snow':
        return '❄️';
      case 'mist':
      case 'smoke':
      case 'haze':
      case 'dust':
      case 'fog':
      case 'sand':
      case 'ash':
      case 'squall':
      case 'tornado':
        return '🌫️';
      default:
        return '🌡️';
    }
  };

  return (
    <div className="bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white border border-white/40 max-w-md mx-auto animate-fadeIn">
      {/* Location Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold">
            {data.name}
          </h2>
          <p className="text-white/70 text-lg mt-1">📍 {data.sys.country}</p>
        </div>
        <div className="text-6xl">{getWeatherEmoji(description)}</div>
      </div>

      {/* Main Temperature */}
      <div className="mb-8">
        <p className="text-7xl font-bold mb-2">{temp}°C</p>
        <p className="text-2xl capitalize text-white/90 font-medium">{description}</p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/20 backdrop-blur-sm p-5 rounded-2xl border border-white/30 hover:bg-white/30 transition">
          <p className="text-white/70 text-sm font-medium mb-2">🤔 Feels Like</p>
          <p className="text-3xl font-bold">{feels}°C</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm p-5 rounded-2xl border border-white/30 hover:bg-white/30 transition">
          <p className="text-white/70 text-sm font-medium mb-2">💧 Humidity</p>
          <p className="text-3xl font-bold">{data.main.humidity}%</p>
        </div>
        <div className="col-span-2 bg-white/20 backdrop-blur-sm p-5 rounded-2xl border border-white/30 hover:bg-white/30 transition">
          <p className="text-white/70 text-sm font-medium mb-2">💨 Wind Speed</p>
          <p className="text-3xl font-bold">{data.wind.speed.toFixed(1)} m/s</p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-white/10 border-t border-white/30 pt-4 mt-6">
        <p className="text-center text-white/60 text-xs">⚡ Real-time weather data</p>
      </div>
    </div>
  );
}
