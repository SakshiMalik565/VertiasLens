'use client';

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { validateInput } from '../validators';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateInput(input);
    if (!validation.isValid) {
      setError(validation.error || 'Invalid search input.');
      return;
    }

    onSearch(validation.normalizedInput);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {isLoading ? (
              <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
            ) : (
              <Search className="h-5 w-5 text-gray-400" />
            )}
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-lg text-slate-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all font-sans bg-panel-glass shadow-inner"
            placeholder="Search by Ticker (e.g., AAPL) or Company Name (e.g., Microsoft)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          className={`px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-all flex items-center gap-2 glow-blue ${
            isLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
          {error}
        </p>
      )}
    </div>
  );
}
