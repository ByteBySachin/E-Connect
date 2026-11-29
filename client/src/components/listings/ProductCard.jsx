import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Scale, MapPin, CheckCircle, Clock } from 'lucide-react';
import { formatCurrency, formatRelativeTime, getConditionBadgeColor } from '../../utils/formatters';
import { useComparison } from '../../context/ComparisonContext';
import { useListings } from '../../context/ListingContext';

export default function ProductCard({ product, viewMode = 'grid' }) {
  const { isInCompare, addToCompare, removeFromCompare } = useComparison();
  const { isFavorite, toggleFavorite } = useListings();
  const navigate = useNavigate();

  if (!product) return null;

  const inCompare = isInCompare(product.id);
  const favorite = isFavorite(product.id);

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  // List View Variant
  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col sm:flex-row p-3 gap-4">
        {/* Image Box */}
        <div className="relative w-full sm:w-56 h-48 sm:h-auto rounded-xl overflow-hidden bg-slate-100 shrink-0">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Condition Badge */}
          <span
            className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold rounded-md border shadow-xs ${getConditionBadgeColor(
              product.condition
            )}`}
          >
            {product.condition}
          </span>
        </div>

        {/* Content Box */}
        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold text-primary-600 uppercase tracking-wider">
                  {product.category} {product.subcategory ? `• ${product.subcategory}` : ''}
                </span>
                <Link to={`/listings/${product.id}`} className="block">
                  <h3 className="text-base font-bold text-slate-900 hover:text-primary-600 transition-colors line-clamp-1 mt-0.5">
                    {product.title}
                  </h3>
                </Link>
              </div>

              {/* Price */}
              <div className="text-right shrink-0">
                <span className="text-xl font-extrabold text-slate-900">
                  {formatCurrency(product.price)}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            {/* Seller & Location */}
            <div className="flex items-center space-x-4 text-xs text-slate-500">
              <div className="flex items-center space-x-1.5">
                <img
                  src={product.seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                  alt={product.seller?.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="font-medium text-slate-700">{product.seller?.name}</span>
                {product.seller?.verified && (
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-50" />
                )}
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{product.location}</span>
              </div>
              <div className="hidden md:flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{formatRelativeTime(product.createdAt)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCompareClick}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  inCompare
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600'
                }`}
                title={inCompare ? 'Remove from comparison' : 'Add to side-by-side comparison'}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{inCompare ? 'In Compare' : 'Compare'}</span>
              </button>

              <button
                onClick={handleFavoriteClick}
                className={`p-1.5 rounded-lg border transition-all ${
                  favorite
                    ? 'bg-red-50 text-red-600 border-red-200'
                    : 'bg-white text-slate-400 border-slate-200 hover:text-red-500'
                }`}
                title={favorite ? 'Remove from favorites' : 'Save to favorites'}
              >
                <Heart className={`w-4 h-4 ${favorite ? 'fill-red-600' : ''}`} />
              </button>

              <Link
                to={`/listings/${product.id}`}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-primary-600 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                View
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View Variant (Default)
  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Image Box */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
          <Link to={`/listings/${product.id}`}>
            <img
              src={product.images?.[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </Link>

          {/* Condition Badge */}
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-bold rounded-lg border shadow-xs backdrop-blur-md ${getConditionBadgeColor(
              product.condition
            )}`}
          >
            {product.condition}
          </span>

          {/* Quick Floating Action Icons */}
          <div className="absolute top-3 right-3 flex items-center space-x-1.5">
            {/* Compare Toggle */}
            <button
              onClick={handleCompareClick}
              className={`p-2 rounded-xl backdrop-blur-md shadow-md transition-all ${
                inCompare
                  ? 'bg-primary-600 text-white ring-2 ring-blue-300 scale-105'
                  : 'bg-white/90 text-slate-600 hover:bg-white hover:text-primary-600'
              }`}
              title={inCompare ? 'In Comparison' : 'Add to Compare'}
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={handleFavoriteClick}
              className={`p-2 rounded-xl backdrop-blur-md shadow-md transition-all ${
                favorite
                  ? 'bg-red-50 text-red-600 ring-2 ring-red-200'
                  : 'bg-white/90 text-slate-400 hover:text-red-600 hover:bg-white'
              }`}
              title={favorite ? 'Saved' : 'Save'}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-red-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span className="font-semibold text-primary-600 uppercase tracking-wider text-[10px]">
              {product.category}
            </span>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span className="text-[11px]">{formatRelativeTime(product.createdAt)}</span>
            </div>
          </div>

          <Link to={`/listings/${product.id}`} className="block group-hover:text-primary-600 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
              {product.title}
            </h3>
          </Link>

          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-xl font-extrabold text-slate-900">
              {formatCurrency(product.price)}
            </span>
            <div className="flex items-center text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1" />
              <span className="truncate max-w-[120px]">{product.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Seller */}
      <div className="px-4 py-3 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-2 min-w-0">
          <img
            src={product.seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
            alt={product.seller?.name}
            className="w-6 h-6 rounded-full object-cover shrink-0"
          />
          <span className="text-xs font-medium text-slate-700 truncate">{product.seller?.name}</span>
          {product.seller?.verified && (
            <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-50 shrink-0" />
          )}
        </div>

        <Link
          to={`/listings/${product.id}`}
          className="text-xs font-bold text-primary-600 hover:text-primary-800 transition-colors"
        >
          Details →
        </Link>
      </div>
    </div>
  );
}
