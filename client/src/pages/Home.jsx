import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import SearchBar from '../components/common/SearchBar';
import CategoryCard from '../components/listings/CategoryCard';
import ProductCard from '../components/listings/ProductCard';
import { listingService } from '../services/listingService';
import { categoryService } from '../services/categoryService';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../data/mockData';

export default function Home() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [featuredListings, setFeaturedListings] = useState([]);
  const [recentListings, setRecentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [catList, res] = await Promise.all([
          categoryService.getCategories().catch(() => FALLBACK_CATEGORIES),
          listingService.getListings({ limit: 20 }),
        ]);

        if (catList && catList.length > 0) {
          setCategories(catList);
        }

        const all = res.listings || [];
        setFeaturedListings(all.filter((l) => l.featured).slice(0, 4));
        setRecentListings(all.slice(0, 8));
      } catch (err) {
        console.error('Failed to load listings:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            {/* Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-primary-700 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-primary-600" />
              <span>Next-Gen Classifieds Marketplace</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight sm:leading-none">
              Find What You Need. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-700">
                Sell What You Don't.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              MarketConnect makes buying and selling straightforward. Browse authentic local advertisements, evaluate products with side-by-side spec comparisons, and connect directly with sellers.
            </p>

            {/* Prominent Hero Search Bar */}
            <div className="pt-4 flex justify-center">
              <SearchBar variant="hero" />
            </div>

            {/* CTA Buttons & Trust Indicators */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs">
              <Link
                to="/explore"
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl shadow-xs transition-colors"
              >
                Browse All Categories
              </Link>
              <Link
                to="/create-listing"
                className="px-5 py-2.5 bg-blue-50 hover:bg-blue-100 text-primary-700 font-bold rounded-xl border border-blue-200 transition-colors"
              >
                Sell Your Product →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
              Explore by Category
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Popular Marketplace Categories</h2>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center space-x-1"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id || cat._id} category={cat} />
          ))}
        </div>
      </section>

      {/* 3. Featured Classified Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-primary-600 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Deals</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Featured Advertisements</h2>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center space-x-1"
          >
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredListings.map((product) => (
            <ProductCard key={product.id || product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Side-by-Side Comparison Feature Banner (Unique Differentiator) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-slate-800">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Scale className="w-3.5 h-3.5 text-blue-400" />
              <span>MarketConnect Exclusive</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Compare Products Side-by-Side Before You Buy.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Torn between different smartphones, vehicles, or laptops? Select up to 4 items and examine their specifications, price variations, and seller credibility side-by-side with lowest-price highlights.
            </p>
            <div className="pt-2">
              <Link
                to="/compare"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-95"
              >
                <span>Try Comparison Tool</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:block absolute -right-8 -bottom-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        </div>
      </section>

      {/* 5. Recently Added Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              <span>Fresh On The Market</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Recently Added Listings</h2>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center space-x-1"
          >
            <span>See More</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentListings.map((product) => (
            <ProductCard key={product.id || product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. How MarketConnect Works */}
      <section className="bg-white py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
              Simple & Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              How MarketConnect Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Buy and sell seamlessly in three straightforward steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3 relative group hover:border-primary-200 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary-600 font-extrabold text-lg flex items-center justify-center">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900">Discover Products</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Filter through thousands of advertisements by category, price ranges, conditions, and exact geographical locations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3 relative group hover:border-primary-200 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary-600 font-extrabold text-lg flex items-center justify-center">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900">Compare Different Sellers</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Place listings side by side to contrast technical specifications, condition reports, warranty terms, and transparent prices.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3 relative group hover:border-primary-200 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary-600 font-extrabold text-lg flex items-center justify-center">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900">Connect Directly</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Send direct enquiries, negotiate transparently, schedule safe local meetups, or complete the purchase without middleman fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Why Choose MarketConnect */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                The Classifieds Difference
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Why Sellers & Buyers Rely On MarketConnect
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">One Unified Account for Buying & Selling</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    No need for multiple profiles. You can publish your unused gear for sale while simultaneously sending enquiries on items you desire.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Specification Comparison Matrix</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Compare technical parameters (RAM, battery life, mileage, manufacturing year) in structured tables instead of deciphering unstructured descriptions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Zero Middleman Surcharges</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Direct communications keep pricing fair and transparent without hefty transaction cuts or listing charges.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="bg-gradient-to-tr from-primary-50 to-blue-100/60 p-8 rounded-3xl border border-blue-200/60 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Ready to declutter or upgrade?</h3>
            <p className="text-xs text-slate-600 max-w-sm">
              List your item in under 2 minutes with customized category specifications and reach thousands of interested local buyers.
            </p>
            <Link
              to="/create-listing"
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm rounded-xl shadow-md transition-all"
            >
              Post an Ad for Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
