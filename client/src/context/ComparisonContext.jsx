import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ComparisonContext = createContext(null);
const STORAGE_KEY = 'marketconnect_compare_items';
const MAX_COMPARE_ITEMS = 4;

export const ComparisonProvider = ({ children }) => {
  const [comparedProducts, setComparedProducts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comparedProducts));
  }, [comparedProducts]);

  const addToCompare = (product) => {
    if (!product) return;

    // Check if already in comparison
    if (comparedProducts.some((p) => p.id === product.id)) {
      toast('This product is already in your comparison list', {
        icon: 'ℹ️',
      });
      return false;
    }

    // Check maximum limit of 4 products
    if (comparedProducts.length >= MAX_COMPARE_ITEMS) {
      toast.error(`You can compare up to ${MAX_COMPARE_ITEMS} products at once. Please remove one first.`);
      return false;
    }

    // Category consistency recommendation (warn if different categories, but allow)
    if (comparedProducts.length > 0 && comparedProducts[0].category !== product.category) {
      toast(
        `Note: Comparing ${product.category} with ${comparedProducts[0].category}. Comparing similar categories provides the best spec breakdown!`,
        { icon: '💡', duration: 4000 }
      );
    }

    setComparedProducts((prev) => [...prev, product]);
    toast.success(`"${product.title.substring(0, 24)}..." added to comparison.`);
    return true;
  };

  const removeFromCompare = (productId) => {
    setComparedProducts((prev) => prev.filter((p) => p.id !== productId));
    toast.success('Removed product from comparison.');
  };

  const clearCompare = () => {
    setComparedProducts([]);
    toast.success('Comparison list cleared.');
  };

  const isInCompare = (productId) => {
    return comparedProducts.some((p) => p.id === productId);
  };

  const value = {
    comparedProducts,
    addToCompare,
    removeFromCompare,
    clearCompare,
    isInCompare,
    maxItems: MAX_COMPARE_ITEMS,
  };

  return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>;
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
