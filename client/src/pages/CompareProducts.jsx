import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, ChevronRight, MessageSquare, ShieldCheck } from 'lucide-react';
import ComparisonTable from '../components/comparison/ComparisonTable';
import { useListings } from '../context/ListingContext';
import { useAuth } from '../context/AuthContext';
import { enquiryService } from '../services/enquiryService';
import Modal from '../components/common/Modal';
import { formatCurrency } from '../utils/formatters';
import toast from 'react-hot-toast';

export default function CompareProducts() {
  const { allListings } = useListings();
  const { user } = useAuth();

  // Enquiry modal trigger for comparison items
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState(
    'Hi, I am comparing items on MarketConnect and would like to ask a question about your listing.'
  );
  const [submitting, setSubmitting] = useState(false);

  const handleOpenEnquiry = (prod) => {
    setSelectedProduct(prod);
    setEnquiryModalOpen(true);
  };

  const handleSendEnquiry = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setSubmitting(true);
    try {
      await enquiryService.sendEnquiry({
        listingId: selectedProduct.id || selectedProduct._id,
        productId: selectedProduct.id || selectedProduct._id,
        productTitle: selectedProduct.title,
        productPrice: selectedProduct.price,
        productImage: selectedProduct.images?.[0],
        message: enquiryMessage.trim(),
      });
      toast.success(`Enquiry sent to ${selectedProduct.seller?.name || 'seller'}!`);
      setEnquiryModalOpen(false);
    } catch (err) {
      toast.error('Failed to send enquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-slate-700 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 font-medium">Side-by-Side Comparison</span>
      </nav>

      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-primary-700 text-xs font-bold border border-blue-200 mb-2">
          <Scale className="w-3.5 h-3.5" />
          <span>Product Comparison Matrix</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Compare Classified Products Side-by-Side
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
          Evaluate technical specifications, verify asking prices, and inspect differences across 2 to 4 advertisements before making purchasing decisions.
        </p>
      </div>

      {/* Comparison Table Component */}
      <ComparisonTable
        onOpenEnquiry={handleOpenEnquiry}
        allAvailableListings={allListings}
      />

      {/* Direct Enquiry Modal */}
      {selectedProduct && (
        <Modal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          title={`Enquire on ${selectedProduct.title}`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSendEnquiry} className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <img
                src={selectedProduct.images?.[0]}
                alt={selectedProduct.title}
                className="w-14 h-14 rounded-lg object-cover bg-slate-100 shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">
                  {selectedProduct.title}
                </h4>
                <p className="text-xs font-black text-primary-600">
                  {formatCurrency(selectedProduct.price)}
                </p>
                <p className="text-[10px] text-slate-400">Seller: {selectedProduct.seller?.name}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Message / Question
              </label>
              <textarea
                rows="4"
                required
                value={enquiryMessage}
                onChange={(e) => setEnquiryMessage(e.target.value)}
                className="w-full px-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white leading-relaxed"
              />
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
                disabled={submitting}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
