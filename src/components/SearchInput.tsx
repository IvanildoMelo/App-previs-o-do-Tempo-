import { Search, MapPin, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { cn } from '@/src/lib/utils';

interface SearchInputProps {
  onSearch: (city: string) => void;
  onLocationClick: () => void;
  isLoading: boolean;
}

export function SearchInput({ onSearch, onLocationClick, isLoading }: SearchInputProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="relative group">
        <input
          id="city-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite o nome da cidade..."
          className={cn(
            "w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-4 pr-12 text-white placeholder:text-white/50",
            "focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300",
            "shadow-lg group-hover:bg-white/15"
          )}
        />
        <button
          id="search-button"
          type="submit"
          disabled={isLoading}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white transition-colors"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
        </button>
      </form>
      
      <button
        id="location-button"
        onClick={onLocationClick}
        disabled={isLoading}
        className={cn(
          "flex items-center justify-center gap-2 w-full py-3 px-4",
          "bg-white/5 hover:bg-white/10 text-white/80 hover:text-white",
          "border border-white/10 rounded-xl transition-all duration-200 text-sm font-medium",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        <MapPin className="w-4 h-4" />
        Usar minha localização
      </button>
    </div>
  );
}
