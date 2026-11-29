import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  Scale,
  MapPin,
  Calendar,
  Share2,
  ChevronRight,
  ShieldCheck,
  Eye,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import ProductGallery from '../components/listings/ProductGallery';
import SellerCard from '../components/listings/SellerCard';
import ProductCard from '../components/listings/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import { listingService } from '../services/listingService';
import { enquiryService } from '../services/enquiryService';
import { useComparison } from '../context/ComparisonContext';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDate, getConditionBadgeColor } from '../utils/formatters';
import toast from 'react-hot-toast';

export default function ListingDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { isInCompare, addToCompare, removeFromCompare } = useComparison();
  const { isFavorite, toggleFavorite } = useListings();

  const [product, setProduct] = useState(null);
  const [similarListings, setSimilarListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Enquiry Modal state
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState(
    'Hi, is this item still available? Are you open to a safe public meetup for inspection?'
  );
  const [sendingEnquiry, setSendingEnquiry] = useState(false);

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const item = await listingService.getListingById(id);
        setProduct(item);
        if (item?.category) {
          const similar = await listingService.getSimilarListings(item.category, item.id);
          setSimilarListings(similar);
        }
      } catch (err) {
        console.error('Failed to load listing:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Loading advertisement details..." />;
  }

  if (!product) {
    return (
      <EmptyState
        title="Listing Not Found"
        description="The advertisement you are looking for has been removed, marked as sold, or never existed."
        actionLabel="Explore All Listings"
        actionLink="/explore"
      />
    );
  }

  const inCompare = isInCompare(product.id);
  const favorite = isFavorite(product.id);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Listing link copied to clipboard!');
    }
  };

  const handleSendEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!enquiryMessage.trim()) {
      toast.error('Please enter an enquiry message');
      return;
    }

    setSendingEnquiry(true);
    try {
      await enquiryService.sendEnquiry({
        listingId: product.id || product._id,
        productId: product.id || product._id,
        productTitle: product.title,
        productPrice: product.price,
        productImage: product.images?.[0],
        message: enquiryMessage.trim(),
      });
      toast.success('Your enquiry has been delivered to the seller!');
      setEnquiryModalOpen(false);
    } catch (err) {
      toast.error(err.message || 'Failed to dispatch enquiry');
    } finally {
      setSendingEnquiry(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-slate-700 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/explore" className="hover:text-slate-700 transition-colors">
          Explore
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/explore?category=${encodeURIComponent(product.category)}`}
          className="hover:text-slate-700 transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Photos & Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gallery Component */}
          <ProductGallery images={product.images} title={product.title} />

          {/* Title, Condition & Pricing Header */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold border shadow-xs ${getConditionBadgeColor(
                  product.condition
                )}`}
              >
                {product.condition}
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleShare}
                  className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                  title="Share Listing"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleFavorite(product)}
                  className={`p-2 rounded-lg border transition-colors ${
                    favorite
                      ? 'bg-red-50 text-red-600 border-red-200'
                      : 'bg-white text-slate-400 border-slate-200 hover:text-red-500'
                  }`}
                  title={favorite ? 'Saved to favorites' : 'Save to favorites'}
                >
                  <Heart className={`w-4 h-4 ${favorite ? 'fill-red-600' : ''}`} />
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-baseline justify-between gap-4 pt-2 border-t border-slate-100">
              <div>
                <span className="text-xs text-slate-400 block font-medium">Asking Price</span>
                <span className="text-3xl sm:text-4xl font-black text-primary-600">
                  {formatCurrency(product.price)}
                </span>
              </div>

              <div className="text-xs text-slate-500 space-y-1 text-right">
                <div className="flex items-center justify-end space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{product.location}</span>
                </div>
                <div className="flex items-center justify-end space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Posted {formatDate(product.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Compare CTA Bar */}
            <div className="pt-3">
              <button
                onClick={() => (inCompare ? removeFromCompare(product.id) : addToCompare(product))}
                className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                  inCompare
                    ? 'bg-primary-600 text-white border-primary-600 shadow-sm shadow-blue-500/20'
                    : 'bg-blue-50/70 hover:bg-blue-100/70 text-primary-700 border-blue-200'
                }`}
              >
                <Scale className="w-4 h-4" />
                <span>
                  {inCompare
                    ? 'In Comparison Table (Click to Remove)'
                    : 'Add to Side-by-Side Comparison Matrix'}
                </span>
              </button>
            </div>
          </div>

          {/* Technical Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-primary-600" />
                <span>Technical Specifications</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between"
                  >
                    <span className="text-slate-400 font-semibold">{key}</span>
                    <span className="font-bold text-slate-800 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Description */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Seller Description
            </h3>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line space-y-2">
              {product.description}
            </div>
          </div>
        </div>

        {/* Right Column: Seller Profile & Actions */}
        <div className="space-y-6 sticky top-24">
          <SellerCard
            seller={product.seller}
            onOpenEnquiry={() => setEnquiryModalOpen(true)}
          />
        </div>
      </div>

      {/* Similar Classified Listings */}
      {similarListings.length > 0 && (
        <section className="pt-10 border-t border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                Related Marketplace Finds
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                Similar Listings in {product.category}
              </h2>
            </div>
            <Link
              to={`/explore?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-bold text-primary-600 hover:text-primary-800"
            >
              See All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarListings.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Enquiry Modal */}
      <Modal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        title="Send Enquiry to Seller"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSendEnquirySubmit} className="space-y-4">
          {/* Product Mini Preview */}
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-14 h-14 rounded-lg object-cover bg-slate-100 shrink-0"
            />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 truncate">{product.title}</h4>
              <p className="text-xs font-black text-primary-600">{formatCurrency(product.price)}</p>
              <p className="text-[10px] text-slate-400">Seller: {product.seller?.name}</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Your Message / Offer
            </label>
            <textarea
              rows="4"
              required
              value={enquiryMessage}
              onChange={(e) => setEnquiryMessage(e.target.value)}
              className="w-full px-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white leading-relaxed"
            />
          </div>

          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start space-x-2 text-[11px] text-primary-700">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Your enquiry is recorded in your dashboard under <strong>My Enquiries</strong> where you can monitor replies.
            </span>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sendingEnquiry}
              className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all disabled:opacity-50"
            >
              {sendingEnquiry ? 'Sending...' : 'Send Enquiry'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
