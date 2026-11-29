import React, { useState } from 'react';
import { Search, MapPin, Grid, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../data/mockData';

export default function SearchBar({
  initialSearch = '',
  initialCategory = 'all',
  initialLocation = 'all',
  variant = 'hero', // 'hero' | 'compact'
  onSearchSubmit,
}) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState(initialLocation);
  const navigate = useNavigate();

  const LOCATIONS = [
    'All Locations',
    'Austin, TX',
    'Dallas, TX',
    'Houston, TX',
    'San Francisco, CA',
    'Seattle, WA',
    'Denver, CO',
    'Chicago, IL',
    'New York, NY',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit({ search, category, location });
    } else {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category && category !== 'all' && category !== 'All Categories') params.set('category', category);
      if (location && location !== 'all' && location !== 'All Locations') params.set('location', location);
      navigate(`/explore?${params.toString()}`);
    }
  };

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex items-center w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 overflow-hidden">
        <div className="pl-3.5 pr-1 text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, brands, or models..."
          className="w-full py-2 px-2 text-sm text-slate-800 placeholder-slate-400 bg-transparent outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
        >
          Search
        </button>
      </form>
    );
  }

  // Hero variant (large, prominent with multi-inputs)
  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl bg-white p-2.5 sm:p-3 rounded-2xl shadow-xl border border-slate-100 flex flex-col md:flex-row items-stretch gap-2.5 transition-all"
    >
      {/* Search Input */}
      <div className="flex-1 flex items-center px-3 py-2 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-200/80 focus-within:border-primary-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/10 transition-all">
        <Search className="w-5 h-5 text-slate-400 shrink-0 mr-2.5" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="What are you looking for? (e.g. iPhone, Tesla, Herman Miller)"
          className="w-full text-sm font-medium text-slate-800 placeholder-slate-400 bg-transparent outline-none"
        />
      </div>

      {/* Category Dropdown */}
      <div className="flex items-center px-3 py-2 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-200/80 focus-within:border-primary-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/10 transition-all md:w-48 shrink-0">
        <Grid className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full text-xs font-medium text-slate-700 bg-transparent outline-none cursor-pointer"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Location Selector */}
      <div className="flex items-center px-3 py-2 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-200/80 focus-within:border-primary-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/10 transition-all md:w-44 shrink-0">
        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full text-xs font-medium text-slate-700 bg-transparent outline-none cursor-pointer"
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Search CTA Button */}
      <button
        type="submit"
        className="px-6 py-3 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-medium text-sm rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all transform active:scale-[0.98] shrink-0"
      >
        <span>Search</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
