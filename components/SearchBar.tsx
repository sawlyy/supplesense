
import React, { useState, useRef } from 'react';
import { Icons } from './Icons';
import { SearchMode } from '../types';
import { searchSupplements } from '../services/geminiService';

interface SearchBarProps {
  onResults: (results: any[]) => void;
  onSearchStart: () => void;
  onClear: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onResults, onSearchStart, onClear }) => {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<SearchMode>(SearchMode.IDLE);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setMode(SearchMode.SEARCHING);
    onSearchStart();
    const results = await searchSupplements(query);
    onResults(results);
    setMode(SearchMode.RESULTS);
  };

  const handleClear = () => {
    setQuery('');
    setMode(SearchMode.FOCUSED);
    onClear();
    inputRef.current?.focus();
  };

  const suggestions = [
    "Ho difficoltà ad addormentarmi",
    "Calo di energia dopo pranzo",
    "Nebbia mentale durante lo studio",
    "Recupero muscolare lento"
  ];

  return (
    <div className={`relative w-full max-w-[640px] mx-auto transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] z-30 ${mode !== SearchMode.IDLE ? 'scale-100' : 'scale-[0.98]'}`}>
      
      {/* Background Glow */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-aura-accent/30 via-indigo-500/30 to-aura-accent/30 rounded-full blur-xl opacity-0 transition-opacity duration-700 ${mode === SearchMode.FOCUSED || mode === SearchMode.SEARCHING ? 'opacity-40' : 'group-hover:opacity-10'}`}></div>
      
      {/* Search Input Container */}
      <form 
        onSubmit={handleSubmit}
        className={`relative flex items-center bg-[#0e0e10] border rounded-full transition-all duration-300 group
          ${mode === SearchMode.FOCUSED || mode === SearchMode.SEARCHING 
            ? 'border-aura-accent/40 shadow-[0_0_40px_-10px_rgba(45,212,191,0.15)]' 
            : 'border-white/10 hover:border-white/20'}`}
      >
        <div className="pl-6 text-gray-500 transition-colors group-focus-within:text-aura-accent">
           {mode === SearchMode.SEARCHING ? (
             <Icons.Sparkles className="w-5 h-5 animate-spin text-aura-accent" />
           ) : (
             <Icons.Search className="w-5 h-5" />
           )}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (mode === SearchMode.IDLE) setMode(SearchMode.FOCUSED); }}
          onBlur={() => { if (!query && mode !== SearchMode.RESULTS) setMode(SearchMode.IDLE); }}
          placeholder="Come ti senti oggi?"
          className="w-full bg-transparent border-none py-4 px-4 text-base md:text-lg text-white placeholder-gray-600 focus:outline-none focus:ring-0 font-light tracking-wide"
        />

        <div className="pr-3 flex items-center">
          {query ? (
             <button 
               type="button"
               onClick={handleClear}
               className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
             >
               <Icons.X className="w-4 h-4" />
             </button>
          ) : (
             <div className="hidden sm:flex items-center gap-2 pr-3 pointer-events-none select-none">
               <span className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/5 text-gray-500 font-mono">⌘K</span>
             </div>
          )}
          
          <button 
            type="submit"
            disabled={!query || mode === SearchMode.SEARCHING}
            className={`ml-2 px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2
              ${query && mode !== SearchMode.SEARCHING 
                ? 'bg-white text-black hover:bg-aura-accent hover:shadow-lg hover:shadow-aura-accent/20 cursor-pointer translate-x-0 opacity-100' 
                : 'bg-white/5 text-gray-600 cursor-not-allowed translate-x-2 opacity-0 w-0 px-0 overflow-hidden'}`}
          >
            <span>Analizza</span>
            <Icons.ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </form>

      {/* Suggestions */}
      {mode === SearchMode.FOCUSED && !query && (
        <div className="absolute top-full left-4 right-4 mt-6 animate-fade-in-down">
          <div className="flex flex-wrap justify-center gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onMouseDown={(e) => {
                  e.preventDefault(); // Prevent blur
                  setQuery(s);
                  inputRef.current?.focus();
                }}
                className="text-xs md:text-sm text-gray-400 bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-aura-accent/20 hover:text-aura-accent px-4 py-2.5 rounded-full transition-all duration-300"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};