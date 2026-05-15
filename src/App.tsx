/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SearchInput } from './components/SearchInput';
import { WeatherDisplay } from './components/WeatherDisplay';
import { WeatherBackground } from './components/WeatherBackground';
import { fetchWeatherByCity, fetchWeatherByCoords, type WeatherData } from './services/weatherService';
import { AlertCircle, CloudSun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo deu errado.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationRequest = () => {
    if (!navigator.geolocation) {
      setError('Geolocalização não é suportada pelo seu navegador.');
      return;
    }

    setLoading(true);
    setError(null);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await fetchWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );
          setWeather(data);
        } catch (err) {
          setError('Não foi possível obter o clima para sua localização.');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        if (err.code === 1) {
          setError('Acesso à localização negado. Por favor, permita o acesso ou busque por cidade.');
        } else {
          setError('Erro ao obter sua localização.');
        }
      },
      { timeout: 10000 }
    );
  };

  // Initial load with geolocation (optional)
  useEffect(() => {
    // We could auto-fetch but maybe better to wait for interaction or at least try once
    handleLocationRequest();
  }, []);

  const isNight = weather ? weather.weather[0].icon.includes('n') : false;

  return (
    <div className="min-h-screen font-sans text-white p-6 md:p-12 overflow-hidden selection:bg-white/20 selection:text-white">
      <WeatherBackground 
        condition={weather?.weather[0].main} 
        isNight={isNight}
      />

      <header className="max-w-md mx-auto mb-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-white/10 rounded-xl">
            <CloudSun size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">SkyCast</h1>
        </div>
        <div className="text-[10px] uppercase tracking-widest font-bold opacity-50">
          OpenWeather API
        </div>
      </header>

      <main className="relative z-10 flex flex-col gap-12">
        <SearchInput 
          onSearch={handleSearch} 
          onLocationClick={handleLocationRequest}
          isLoading={loading}
        />

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto w-full bg-red-500/20 backdrop-blur-md border border-red-500/30 p-4 rounded-2xl flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
              <p className="text-sm text-red-100 leading-relaxed font-medium">
                {error}
              </p>
            </motion.div>
          )}

          {weather && !loading && (
            <WeatherDisplay key={weather.name + weather.dt} data={weather} />
          )}

          {!weather && !loading && !error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-white/40 text-sm font-medium italic">
                Aguardando busca ou localização...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-6 left-0 right-0 text-center text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold">
        Desenvolvido com ❤️ por SkyCast Team
      </footer>
    </div>
  );
}
