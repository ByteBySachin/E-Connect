import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  Search,
  ArrowUpDown,
} from 'lucide-react';
import FilterSidebar from '../components/listings/FilterSidebar';
import ProductCard from '../components/listings/ProductCard';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { listingService } from '../services/listingService';

export default function ExploreListings() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters state from URL query parameters
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'all',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    condition: searchParams.getAll('condition') || [],
    location: searchParams.get('location') || 'all',
    datePosted: searchParams.get('datePosted') || '',
    sortBy: searchParams.get('sortBy') || 'newest',
  });

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // Sync state with URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.category && filters.category !== 'all') params.set('category', filters.category);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.condition?.length > 0) {
      filters.condition.forEach((c) => params.append('condition', c));
    }
    if (filters.location && filters.location !== 'all') params.set('location', filters.location);
    if (filters.datePosted) params.set('datePosted', filters.datePosted);
    if (filters.sortBy) params.set('sortBy', filters.sortBy);

    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  // Fetch listings on filter change
  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const res = await listingService.getListings(filters);
        setListings(res.listings || []);
        setCurrentPage(1);
      } catch (err) {
        console.error('Failed to fetch filtered listings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      minPrice: '',
      maxPrice: '',
      condition: [],
      location: 'all',
      datePosted: '',
      sortBy: 'newest',
    });
  };

  const removeFilterChip = (type, val = null) => {
    if (type === 'condition') {
      setFilters((prev) => ({
        ...prev,
        condition: prev.condition.filter((c) => c !== val),
      }));
    } else if (type === 'price') {
      setFilters((prev) => ({ ...prev, minPrice: '', maxPrice: '' }));
    } else {
      setFilters((prev) => ({ ...prev, [type]: type === 'category' || type === 'location' ? 'all' : '' }));
    }
  };

  // Pagination calculation
  const totalItems = listings.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedListings = listings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Explore Classified Listings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Browse authentic classifieds from sellers, compare specs, or discover local bargains.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            totalResults={totalItems}
          />
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm lg:hidden flex justify-end">
            <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-4 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm">Filters</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                totalResults={totalItems}
              />
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 bg-primary-600 text-white font-semibold text-xs rounded-xl"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Right Section: Results & Controls */}
        <div className="lg:col-span-3 space-y-5">
          {/* Controls Bar: Search, View Mode & Sort */}
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange({ search: e.target.value })}
                placeholder="Search within results..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500 focus:bg-white"
              />
              {filters.search && (
                <button
                  onClick={() => handleFilterChange({ search: '' })}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle & Sort & Views */}
            <div className="flex items-center space-x-2 w-full sm:w-auto justify-between sm:justify-end">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {/* Sorting Selector */}
              <div className="flex items-center space-x-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange({ sortBy: e.target.value })}
                  className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>

              {/* Grid / List View Toggle */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white text-primary-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white text-primary-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(filters.search ||
            (filters.category && filters.category !== 'all') ||
            filters.minPrice ||
            filters.maxPrice ||
            filters.condition?.length > 0 ||
            (filters.location && filters.location !== 'all') ||
            filters.datePosted) && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                Active Filters:
              </span>

              {filters.search && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold">
                  <span>Search: "{filters.search}"</span>
                  <button onClick={() => removeFilterChip('search')}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              )}

              {filters.category && filters.category !== 'all' && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold">
                  <span>{filters.category}</span>
                  <button onClick={() => removeFilterChip('category')}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              )}

              {(filters.minPrice || filters.maxPrice) && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold">
                  <span>
                    Price: ${filters.minPrice || '0'} - ${filters.maxPrice || '∞'}
                  </span>
                  <button onClick={() => removeFilterChip('price')}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              )}

              {filters.condition?.map((cond) => (
                <span
                  key={cond}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold"
                >
                  <span>{cond}</span>
                  <button onClick={() => removeFilterChip('condition', cond)}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              ))}

              {filters.location && filters.location !== 'all' && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold">
                  <span>{filters.location}</span>
                  <button onClick={() => removeFilterChip('location')}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              )}

              {filters.datePosted && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-blue-50 text-primary-700 border border-blue-200 rounded-lg text-xs font-semibold">
                  <span>Past {filters.datePosted}</span>
                  <button onClick={() => removeFilterChip('datePosted')}>
                    <X className="w-3 h-3 hover:text-primary-900" />
                  </button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs text-primary-600 hover:text-primary-800 font-bold ml-2 underline"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Results Grid / List */}
          {loading ? (
            <LoadingSpinner text="Searching classified listings..." />
          ) : paginatedListings.length === 0 ? (
            <EmptyState
              title="No Listings Found"
              description="No advertisements match your current search and filter combination. Try clearing filters or searching with broader keywords."
              actionLabel="Clear All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                    : 'space-y-4'
                }
              >
                {paginatedListings.map((item) => (
                  <ProductCard key={item.id} product={item} viewMode={viewMode} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
