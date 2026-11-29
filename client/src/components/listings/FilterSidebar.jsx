import React, { useEffect, useState } from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { getCategories } from '../../services/categoryService';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../../data/mockData';
import PriceRangeFilter from './PriceRangeFilter';

export default function FilterSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults = 0,
}) {
  const CONDITIONS = [
    'Brand New',
    'Like New',
    'Used - Excellent',
    'Used - Good',
    'Used - Fair',
  ];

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

  const DATE_POSTED_OPTIONS = [
    { label: 'Anytime', value: '' },
    { label: 'Past 24 Hours', value: '24h' },
    { label: 'Past 7 Days', value: '7d' },
    { label: 'Past 30 Days', value: '30d' },
  ];

  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const list = await getCategories();
        const next = Array.isArray(list) ? list : list?.categories || [];
        if (next.length > 0) setCategories(next);
      } catch (err) {
        console.warn('Failed to load categories:', err.message);
      }
    };
    loadCategories();
  }, []);

  const handleConditionToggle = (cond) => {
    const current = filters.condition || [];
    const updated = current.includes(cond)
      ? current.filter((c) => c !== cond)
      : [...current, cond];
    onFilterChange({ condition: updated });
  };

  const hasActiveFilters =
    (filters.category && filters.category !== 'all' && filters.category !== 'All Categories') ||
    (filters.minPrice !== '' && filters.minPrice !== undefined) ||
    (filters.maxPrice !== '' && filters.maxPrice !== undefined) ||
    (filters.condition && filters.condition.length > 0) ||
    (filters.location && filters.location !== 'all' && filters.location !== 'All Locations') ||
    (filters.datePosted && filters.datePosted !== '');

  return (
    <aside className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-slate-900">Filter Listings</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="flex items-center space-x-1 text-xs text-primary-600 hover:text-primary-800 font-semibold transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Category
        </label>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onFilterChange({ category: 'all' })}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
              !filters.category || filters.category === 'all' || filters.category === 'All Categories'
                ? 'bg-blue-50 text-primary-700 font-bold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>All Categories</span>
            <span className="text-[10px] text-slate-400">({totalResults})</span>
          </button>
          {categories.map((cat) => {
  const isSelected = filters.category?.toLowerCase() === (cat.name || '').toLowerCase();
  return (
    <button
      key={cat.id || cat._id}
      type="button"
      onClick={() => onFilterChange({ category: cat.name })}
      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
        isSelected ? 'bg-blue-50 text-primary-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      <span>{cat.name}</span>
      <span className="text-[10px] text-slate-400"></span>
    </button>
  );
})}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Price Range ($)
        </label>
        <PriceRangeFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onChange={({ minPrice, maxPrice }) => onFilterChange({ minPrice, maxPrice })}
        />
      </div>

      {/* Condition Filter */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Product Condition
        </label>
        <div className="space-y-1.5">
          {CONDITIONS.map((cond) => {
            const isChecked = filters.condition?.includes(cond);
            return (
              <label
                key={cond}
                className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer hover:text-slate-900 select-none"
              >
                <input
                  type="checkbox"
                  checked={!!isChecked}
                  onChange={() => handleConditionToggle(cond)}
                  className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 border-slate-300"
                />
                <span>{cond}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Location Filter */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Location
        </label>
        <select
          value={filters.location || 'all'}
          onChange={(e) => onFilterChange({ location: e.target.value })}
          className="w-full px-3 py-2 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500 focus:bg-white cursor-pointer"
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Date Posted Filter */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Date Posted
        </label>
        <div className="space-y-1.5">
          {DATE_POSTED_OPTIONS.map((opt) => (
            <label
              key={opt.label}
              className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer hover:text-slate-900 select-none"
            >
              <input
                type="radio"
                name="datePosted"
                value={opt.value}
                checked={(filters.datePosted || '') === opt.value}
                onChange={() => onFilterChange({ datePosted: opt.value })}
                className="w-3.5 h-3.5 text-primary-600 focus:ring-primary-500 border-slate-300"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
