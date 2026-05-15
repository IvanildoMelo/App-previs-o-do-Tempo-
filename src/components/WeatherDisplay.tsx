import { Wind, Droplets, Thermometer, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { WeatherData } from '../services/weatherService';
import type { ReactNode, Key } from 'react';

interface WeatherDisplayProps {
  data: WeatherData;
  key?: Key;
}

export function WeatherDisplay({ data }: WeatherDisplayProps) {
  const formatTemp = (temp: number) => Math.round(temp);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 text-white/70 mb-2">
          <MapPin size={16} />
          <span className="text-sm font-medium tracking-wider uppercase">
            {data.name}, {data.sys.country}
          </span>
        </div>
        
        <div className="flex flex-col items-center">
          <img 
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`} 
            alt={data.weather[0].description}
            className="w-32 h-32 -my-2 drop-shadow-2xl"
          />
          <h2 className="text-8xl font-light text-white tracking-tighter mb-2 font-display">
            {formatTemp(data.main.temp)}°
          </h2>
          <p className="text-xl text-white/90 capitalize font-medium">
            {data.weather[0].description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <WeatherStat 
          id="stat-wind"
          icon={<Wind className="text-blue-200" />} 
          label="Vento" 
          value={`${Math.round(data.wind.speed * 3.6)} km/h`} 
        />
        <WeatherStat 
          id="stat-humidity"
          icon={<Droplets className="text-cyan-200" />} 
          label="Umidade" 
          value={`${data.main.humidity}%`} 
        />
        <WeatherStat 
          id="stat-feels-like"
          icon={<Thermometer className="text-orange-200" />} 
          label="Sensação" 
          value={`${formatTemp(data.main.feels_like)}°`} 
        />
      </div>
    </motion.div>
  );
}

function WeatherStat({ icon, label, value, id }: { icon: ReactNode; label: string; value: string; id?: string }) {
  return (
    <div id={id} className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col items-center text-center">
      <div className="mb-2 p-2 bg-white/5 rounded-full">{icon}</div>
      <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">{label}</span>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  );
}
