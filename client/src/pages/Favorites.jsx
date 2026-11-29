import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, PackageOpen, ArrowRight } from 'lucide-react';
import { useListings } from '../context/ListingContext';
import { favoriteService } from '../services/favoriteService';
import ProductCard from '../components/listings/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Favorites() {
  const { favorites, allListings } = useListings();
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true);
      try {
        const backendFavs = await favoriteService.getFavorites();
        if (backendFavs && backendFavs.length > 0) {
          setFavoriteProducts(backendFavs);
        } else {
          // Fallback to matching with allListings
          const matched = allListings.filter((item) =>
            favorites.includes(item.id || item._id)
          );
          setFavoriteProducts(matched);
        }
      } catch (err) {
        console.warn('Backend favorites load note:', err.message);
        const matched = allListings.filter((item) =>
          favorites.includes(item.id || item._id)
        );
        setFavoriteProducts(matched);
      } finally {
        setLoading(false);
      }
    };
    loadFavorites();
  }, [favorites, allListings]);

  if (loading) {
    return <LoadingSpinner text="Loading saved favorites..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6">
        <div className="flex items-center space-x-2 text-primary-600 text-xs font-bold uppercase tracking-wider mb-1">
          <Heart className="w-4 h-4 fill-primary-600" />
          <span>Saved Advertisements</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Your Saved Favorites ({favoriteProducts.length})
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Quickly monitor pricing updates, compare specifications, or reach out to sellers on items you have bookmarked.
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-12 text-center max-w-md mx-auto space-y-4">
          <PackageOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">No Saved Favorites</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Click the heart icon on any advertisement to save it here for convenient future reference.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-primary-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-primary-700 transition-colors"
          >
            <span>Explore Listings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favoriteProducts.map((item) => (
            <ProductCard key={item.id || item._id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
