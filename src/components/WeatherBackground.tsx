import { useMemo } from 'react';
import { cn } from '@/src/lib/utils';

interface WeatherBackgroundProps {
  condition?: string;
  isNight?: boolean;
}

export function WeatherBackground({ condition = 'default', isNight = false }: WeatherBackgroundProps) {
  const gradientClass = useMemo(() => {
    if (isNight) return 'from-slate-900 to-indigo-950';

    const cond = condition.toLowerCase();
    if (cond.includes('clear')) return 'from-blue-400 to-blue-600';
    if (cond.includes('cloud')) return 'from-sky-500 to-blue-700';
    if (cond.includes('rain') || cond.includes('drizzle')) return 'from-slate-600 to-slate-800';
    if (cond.includes('thunderstorm')) return 'from-slate-800 to-indigo-900';
    if (cond.includes('snow')) return 'from-blue-100 to-blue-300';
    
    return 'from-blue-500 to-indigo-600';
  }, [condition, isNight]);

  return (
    <div 
      id="weather-background"
      className={cn(
        "fixed inset-0 -z-10 bg-gradient-to-br transition-colors duration-1000",
        gradientClass
      )}
    >
      <div className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent opacity-50"></div>
    </div>
  );
}
