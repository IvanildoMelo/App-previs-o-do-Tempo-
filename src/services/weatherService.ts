/// <reference types="vite/client" />
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    main: string;
  }>;
  wind: {
    speed: number;
  };
  dt: number;
  sys: {
    country: string;
  };
}

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('A chave da API do OpenWeatherMap não foi configurada. Verifique as configurações.');
  }

  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Cidade não encontrada.');
    }
    throw new Error('Erro ao buscar clima. Tente novamente mais tarde.');
  }

  return response.json();
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('A chave da API do OpenWeatherMap não foi configurada. Verifique as configurações.');
  }

  const response = await fetch(
    `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar clima por localização.');
  }

  return response.json();
}
