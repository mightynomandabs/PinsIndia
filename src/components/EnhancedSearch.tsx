import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface EnhancedSearchProps {
  onSearch: (query: string) => void;
  user?: any;
}

export const EnhancedSearch = ({ onSearch, user }: EnhancedSearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Trending search tags
  const trendingTags = [
    { label: 'Summer Dresses', hot: true },
    { label: 'Sustainable Fashion', editorsPick: true },
    { label: 'Street Style', hot: true },
    { label: 'Minimalist', editorsPick: true },
    { label: 'Vintage', hot: true },
    { label: 'Athleisure', editorsPick: true }
  ];

  // Popular search queries
  const popularQueries = [
    'Summer dresses',
    'White sneakers',
    'Denim jacket',
    'Floral patterns',
    'Sustainable brands',
    'Vintage accessories'
  ];

  // Filter options
  const filterOptions = [
    { id: 'category', label: 'Category', icon: '📂' },
    { id: 'price', label: 'Price', icon: '💰' },
    { id: 'brand', label: 'Brand', icon: '🏷️' },
    { id: 'color', label: 'Color', icon: '🎨' }
  ];

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('pins-search-history');
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowSearchSuggestions(false);
    
    // Add to search history
    if (query.trim() && !searchHistory.includes(query)) {
      const newHistory = [query, ...searchHistory.slice(0, 4)];
      setSearchHistory(newHistory);
      localStorage.setItem('pins-search-history', JSON.stringify(newHistory));
    }
    
    onSearch(query);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('pins-search-history');
  };

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        handleSearch(transcript);
        setIsListening(false);
      };
      
      recognition.onerror = () => {
        setIsListening(false);
      };
      
      recognition.start();
    } else {
      alert('Speech recognition is not supported in this browser.');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(searchQuery);
    } else if (e.key === 'Escape') {
      setShowSearchSuggestions(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* User Greeting */}
      {user && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {user.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="text-sm text-foreground">
              Hi, {user.email?.split('@')[0] || 'there'}! 👋
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            Trending in Shivamogga 📍
          </div>
        </div>
      )}

      {/* Enhanced Search Bar */}
      <div className="relative">
        <div className="relative">
          <Input
            ref={searchInputRef}
            placeholder="Search for styles, brands, or trends..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchSuggestions(e.target.value.length > 0);
            }}
            onFocus={() => setShowSearchSuggestions(true)}
            onKeyDown={handleKeyDown}
            className="pr-20"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            <button
              onClick={startVoiceSearch}
              className={`p-1 rounded-full transition-colors ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label="Voice search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </button>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Search Suggestions */}
        {showSearchSuggestions && (
          <Card className="absolute top-full left-0 right-0 z-50 mt-1 p-4 shadow-xl">
            <div className="space-y-4">
              {/* Recent Searches */}
              {searchHistory.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm text-gray-600">Recent Searches</h4>
                    <button
                      onClick={clearSearchHistory}
                      className="text-xs text-red-500 hover:text-red-700"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {searchHistory.map((query, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(query)}
                        className="w-full text-left p-2 hover:bg-gray-50 rounded-md transition-colors text-sm flex items-center gap-2"
                      >
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {query}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-gray-600">Popular Searches</h4>
                <div className="space-y-1">
                  {popularQueries
                    .filter(query => query.toLowerCase().includes(searchQuery.toLowerCase()))
                    .slice(0, 5)
                    .map((query, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(query)}
                        className="w-full text-left p-2 hover:bg-gray-50 rounded-md transition-colors text-sm flex items-center gap-2"
                      >
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        {query}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Filter Chips */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-sm text-gray-600">Filters</h3>
          {selectedFilter && (
            <button
              onClick={() => setSelectedFilter('')}
              className="text-xs text-red-500 hover:text-red-700"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(selectedFilter === filter.id ? '' : filter.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 flex items-center gap-1 ${
                selectedFilter === filter.id
                  ? 'bg-red-100 text-red-700 border border-red-200'
                  : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
              }`}
            >
              <span>{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Trending Tags */}
      <div className="space-y-3">
        <h3 className="font-medium text-sm text-gray-600">Trending Now</h3>
        <div className="flex flex-wrap gap-2">
          {trendingTags.map((tag, index) => (
            <button
              key={index}
              onClick={() => handleSearch(tag.label)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 ${
                tag.hot 
                  ? 'bg-red-100 text-red-700 border border-red-200' 
                  : 'bg-blue-100 text-blue-700 border border-blue-200'
              }`}
            >
              {tag.label}
              {tag.hot && <span className="ml-1">🔥</span>}
              {tag.editorsPick && <span className="ml-1">⭐</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}; 