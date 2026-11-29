import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { listingService } from '../services/listingService';
import { favoriteService } from '../services/favoriteService';
import { useAuth } from './AuthContext';

const ListingContext = createContext(null);
const FAVORITES_STORAGE_KEY = 'marketconnect_favorites';

export const ListingProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [allListings, setAllListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(false);

  // Sync favorites with backend when authenticated
  useEffect(() => {
    const fetchBackendFavorites = async () => {
      if (isAuthenticated) {
        try {
          const backendFavs = await favoriteService.getFavorites();
          const favIds = backendFavs.map((f) => f.id || f._id);
          setFavorites(favIds);
          localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favIds));
        } catch (err) {
          console.warn('Favorites sync note:', err.message);
        }
      }
    };
    fetchBackendFavorites();
  }, [isAuthenticated]);

  const fetchAllListings = async () => {
    setLoadingListings(true);
    try {
      const res = await listingService.getListings({ limit: 50 });
      setAllListings(res.listings || []);
    } catch (err) {
      console.error('Failed to fetch listings:', err);
    } finally {
      setLoadingListings(false);
    }
  };

  useEffect(() => {
    fetchAllListings();
  }, []);

  const toggleFavorite = async (product) => {
    if (!product) return;
    const prodId = product.id || product._id;
    const isCurrentlyFav = favorites.includes(prodId);

    if (isCurrentlyFav) {
      // Remove
      setFavorites((prev) => prev.filter((id) => id !== prodId));
      localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites.filter((id) => id !== prodId))
      );
      toast.success('Removed from Favorites');

      if (isAuthenticated) {
        try {
          await favoriteService.removeFavorite(prodId);
        } catch (err) {
          console.warn('Backend favorite remove note:', err.message);
        }
      }
    } else {
      // Add
      const nextFavs = [...favorites, prodId];
      setFavorites(nextFavs);
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(nextFavs));
      toast.success('Added to Favorites');

      if (isAuthenticated) {
        try {
          await favoriteService.addFavorite(prodId);
        } catch (err) {
          console.warn('Backend favorite add note:', err.message);
        }
      }
    }
  };

  const isFavorite = (productId) => favorites.includes(productId);

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
    allListings,
    loadingListings,
    refreshListings: fetchAllListings,
  };

  return <ListingContext.Provider value={value}>{children}</ListingContext.Provider>;
};

export const useListings = () => {
  const context = useContext(ListingContext);
  if (!context) {
    throw new Error('useListings must be used within a ListingProvider');
  }
  return context;
};
