import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ placeholder = "Search luxury destinations, villas, experiences...", onSearch }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  // Sample data for search
  const searchData = [
    {
      id: 1,
      name: "Santorini Luxury Villas",
      desc: "Private infinity pools with Caldera views",
      price: "$1,200/night",
      type: "destination",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      name: "Maldives Overwater Bungalow",
      desc: "Private butler & underwater restaurant access",
      price: "$2,500/night",
      type: "destination",
      image: "https://images.unsplash.com/photo-1590523541541-88ae2f8a0ebf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      name: "Swiss Alps Chalet",
      desc: "Ski-in/ski-out with private chef",
      price: "$1,800/night",
      type: "destination",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      name: "Bali Private Villa",
      desc: "Luxury villa with private pool and ocean view",
      price: "$900/night",
      type: "destination",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 5,
      title: "Santorini Luxury Escape",
      desc: "7 days in private villas with infinity pools",
      price: "$12,500",
      days: "7 Days / 6 Nights",
      type: "package",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 6,
      title: "Maldives Paradise Package",
      desc: "Overwater bungalow experience with private butler",
      price: "$18,000",
      days: "8 Days / 7 Nights",
      type: "package",
      image: "https://images.unsplash.com/photo-1590523541541-88ae2f8a0ebf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  const handleSearch = () => {
    if (query.trim().length < 2) {
      return;
    }
    
    // Filter search results
    const filteredResults = searchData.filter(item => {
      const searchText = [
        item.name || item.title || '',
        item.desc || '',
        item.days || '',
        item.price || ''
      ].join(' ').toLowerCase();
      
      return searchText.includes(query.toLowerCase());
    });
    
    setSearchResults(filteredResults);
    setShowResults(true);
    
    // If parent component provided onSearch prop, use it
    if (onSearch) {
      onSearch(query, filteredResults);
    }
    
    console.log('Searching for:', query, 'Found:', filteredResults.length, 'results');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    if (e.target.value.length === 0) {
      setShowResults(false);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setShowResults(false);
    setSearchResults([]);
  };

  const closeResults = () => {
    setShowResults(false);
  };

  // Handle View Details button click - Navigate to existing pages
  const handleViewDetails = (item, e) => {
    e.stopPropagation();
    
    if (item.type === 'destination') {
      // Navigate to Destinations page with search query
      navigate('/destinations', { 
        state: { 
          searchQuery: query,
          scrollToItem: item.name
        }
      });
    } else if (item.type === 'package') {
      // Navigate to Packages page with search query
      navigate('/packages', { 
        state: { 
          searchQuery: query,
          scrollToItem: item.title
        }
      });
    }
    
    setShowResults(false);
  };

  // Handle Book Now button click
  const handleBookNow = (item, e) => {
    e.stopPropagation();
    navigate('/booking', { 
      state: { 
        selectedItem: item.name || item.title,
        price: item.price,
        type: item.type
      }
    });
    setShowResults(false);
  };

  // Handle entire result item click
  const handleResultClick = (item) => {
    if (item.type === 'destination') {
      navigate('/destinations', { 
        state: { 
          searchQuery: query,
          scrollToItem: item.name
        }
      });
    } else if (item.type === 'package') {
      navigate('/packages', { 
        state: { 
          searchQuery: query,
          scrollToItem: item.title
        }
      });
    }
    setShowResults(false);
  };

  // Popular search suggestions
  const popularSearches = [
    "Santorini", "Maldives", "Bali", "Dubai", "Paris", "Tokyo", 
    "Luxury Villa", "Beach Resort", "Mountain Retreat"
  ];

  return (
    <div className="w-full max-w-4xl mx-auto relative">
      {/* Search Input Container */}
      <div className={`relative bg-white rounded-2xl shadow-2xl border-2 transition-all duration-300 ${
        isFocused ? 'border-blue-500 shadow-3xl' : 'border-gray-200'
      }`}>
        {/* Search Icon */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <svg 
            className={`w-6 h-6 transition-colors duration-300 ${
              isFocused ? 'text-blue-500' : 'text-gray-400'
            }`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>

        {/* Search Input */}
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={placeholder}
          className="w-full pl-12 pr-20 py-4 text-lg text-gray-800 bg-transparent focus:outline-none rounded-2xl placeholder-gray-400"
        />

        {/* Clear Button */}
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-16 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={query.trim().length < 2}
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
            query.trim().length >= 2
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:from-blue-600 hover:to-purple-700 hover:shadow-xl hover:scale-105'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Search
        </button>
      </div>

      {/* Search Suggestions */}
      {isFocused && query.length > 0 && !showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
          <div className="p-4">
            <div className="text-sm text-gray-500 mb-2">Try searching for:</div>
            <div className="space-y-2">
              {popularSearches
                .filter(suggestion => 
                  suggestion.toLowerCase().includes(query.toLowerCase())
                )
                .slice(0, 4)
                .map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(suggestion);
                      setTimeout(handleSearch, 100);
                    }}
                    className="w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 text-gray-700 hover:text-blue-600 flex items-center gap-3"
                  >
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    {suggestion}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Popular Searches when no query but focused */}
      {isFocused && query.length === 0 && !showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
          <div className="p-4">
            <div className="text-sm text-gray-500 mb-2">Popular destinations:</div>
            <div className="grid grid-cols-2 gap-2">
              {popularSearches.slice(0, 6).map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(suggestion);
                    setTimeout(handleSearch, 100);
                  }}
                  className="text-left p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 text-gray-700 hover:text-blue-600 text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
          {/* Results Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
            <div>
              <span className="font-semibold text-gray-800">
                {searchResults.length} results for "{query}"
              </span>
            </div>
            <button
              onClick={closeResults}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Results List */}
          <div className="p-4">
            {searchResults.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p className="text-gray-600">No results found for "{query}"</p>
                <p className="text-gray-500 text-sm mt-2">Try different keywords</p>
              </div>
            ) : (
              <div className="space-y-4">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleResultClick(item)}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-300 hover:shadow-md"
                  >
                    <img
                      src={item.image}
                      alt={item.name || item.title}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold text-gray-800 text-lg">
                          {item.name || item.title}
                        </h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.type === 'package' 
                            ? 'bg-green-100 text-green-800 border border-green-200'
                            : 'bg-blue-100 text-blue-800 border border-blue-200'
                        }`}>
                          {item.type === 'package' ? '📦 Package' : '📍 Destination'}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {item.desc}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-blue-600 font-bold text-lg">
                            {item.price}
                          </span>
                          {item.days && (
                            <span className="text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded">
                              {item.days}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => handleBookNow(item, e)}
                            className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors duration-200 shadow-md"
                          >
                            Book Now
                          </button>
                          <button 
                            onClick={(e) => handleViewDetails(item, e)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors duration-200 shadow-md"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Character Count Indicator */}
      <div className={`mt-2 text-xs transition-opacity duration-300 text-center ${
        query.length > 0 ? 'opacity-100' : 'opacity-0'
      } ${query.length < 2 ? 'text-red-500' : 'text-green-500'}`}>
        {query.length < 2 
          ? 'Type at least 2 characters to search' 
          : `Press Enter or click Search to find "${query}"`
        }
      </div>
    </div>
  );
}