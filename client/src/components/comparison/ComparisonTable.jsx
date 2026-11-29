import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Check,
  AlertCircle,
  Eye,
  MessageSquare,
  Sparkles,
  ArrowRight,
  TrendingDown,
  X,
} from 'lucide-react';
import { formatCurrency, formatDate, getConditionBadgeColor } from '../../utils/formatters';
import { useComparison } from '../../context/ComparisonContext';
import Modal from '../common/Modal';

export default function ComparisonTable({ onOpenEnquiry, allAvailableListings = [] }) {
  const { comparedProducts, removeFromCompare, clearCompare, addToCompare, maxItems } = useComparison();
  const [highlightDifferences, setHighlightDifferences] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState('');

  if (comparedProducts.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-12 text-center max-w-xl mx-auto my-8">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No Products in Comparison</h3>
        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
          Select between 2 and 4 products across our classified listings to evaluate technical specifications, prices, conditions, and seller ratings side-by-side.
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center space-x-2 px-5 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm rounded-xl shadow-sm transition-colors"
        >
          <span>Explore Listings to Compare</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  // Calculate lowest price among products
  const lowestPrice = Math.min(...comparedProducts.map((p) => p.price));

  // Collect all unique specification keys across all products in comparison
  const allSpecKeys = Array.from(
    new Set(
      comparedProducts.flatMap((p) => Object.keys(p.specifications || {}))
    )
  );

  // Helper to check if a row differs across products
  const hasDiffInRow = (getter) => {
    if (comparedProducts.length <= 1) return false;
    const firstVal = getter(comparedProducts[0]);
    return comparedProducts.some((p) => String(getter(p)) !== String(firstVal));
  };

  const isSpecDiff = (key) => {
    return hasDiffInRow((p) => p.specifications?.[key] || '—');
  };

  // Listings eligible to be added to comparison
  const candidateListings = allAvailableListings
    .filter((item) => !comparedProducts.some((cp) => cp.id === item.id))
    .filter((item) =>
      modalSearch ? item.title.toLowerCase().includes(modalSearch.toLowerCase()) : true
    );

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Comparing ({comparedProducts.length}/{maxItems})
          </span>
          {comparedProducts.length >= 2 && (
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-md border border-emerald-200 flex items-center">
              <TrendingDown className="w-3 h-3 mr-1" />
              Lowest Price Highlighted
            </span>
          )}
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Highlight Differences Toggle */}
          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={highlightDifferences}
              onChange={(e) => setHighlightDifferences(e.target.checked)}
              className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 border-slate-300"
            />
            <span>Highlight Differences</span>
          </label>

          {comparedProducts.length < maxItems && (
            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-primary-700 text-xs font-bold rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          )}

          <button
            onClick={clearCompare}
            className="text-xs text-red-600 hover:text-red-700 font-semibold px-2 py-1.5 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Main Horizontally Scrollable Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[700px]">
            {/* Header / Product Columns */}
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400 w-44 sticky left-0 bg-slate-50 z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Feature / Specs
                </th>
                {comparedProducts.map((p) => {
                  const isLowest = p.price === lowestPrice;
                  return (
                    <th key={p.id} className="p-5 text-left align-top min-w-[240px] max-w-[280px] border-r border-slate-100 last:border-r-0">
                      <div className="relative space-y-3">
                        {/* Remove Action */}
                        <button
                          onClick={() => removeFromCompare(p.id)}
                          className="absolute -top-2 -right-2 p-1.5 text-slate-400 hover:text-red-600 bg-white hover:bg-red-50 rounded-lg border border-slate-200 shadow-xs transition-colors"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        {/* Image */}
                        <div className="w-full h-36 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={p.images?.[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80'}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Category & Title */}
                        <div>
                          <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider">
                            {p.category}
                          </span>
                          <Link
                            to={`/listings/${p.id}`}
                            className="block font-bold text-sm text-slate-900 hover:text-primary-600 transition-colors line-clamp-2 mt-0.5"
                          >
                            {p.title}
                          </Link>
                        </div>

                        {/* Price & Lowest Badge */}
                        <div className="pt-1">
                          <div className="text-xl font-extrabold text-slate-900">
                            {formatCurrency(p.price)}
                          </div>
                          {isLowest && comparedProducts.length > 1 && (
                            <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md">
                              ★ Lowest Price
                            </span>
                          )}
                        </div>
                      </div>
                    </th>
                  );
                })}

                {/* Slot to add another product if < 4 */}
                {comparedProducts.length < maxItems && (
                  <th className="p-6 text-center align-middle min-w-[200px] border-dashed border-2 border-slate-200/80 m-4 rounded-xl">
                    <button
                      onClick={() => setAddModalOpen(true)}
                      className="flex flex-col items-center justify-center p-6 text-slate-400 hover:text-primary-600 transition-colors w-full"
                    >
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-2 group-hover:bg-blue-50">
                        <Plus className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">Add Another Product</span>
                      <span className="text-[11px] text-slate-400 mt-0.5">Up to 4 items</span>
                    </button>
                  </th>
                )}
              </tr>
            </thead>

            {/* Table Body: Key Classified Dimensions */}
            <tbody className="divide-y divide-slate-100 text-xs">
              {/* Product Condition */}
              <tr className={highlightDifferences && hasDiffInRow((p) => p.condition) ? 'bg-amber-50/50' : ''}>
                <td className="p-4 font-bold text-slate-700 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Condition
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-4 text-slate-800 border-r border-slate-100 last:border-r-0">
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${getConditionBadgeColor(p.condition)}`}>
                      {p.condition}
                    </span>
                  </td>
                ))}
                {comparedProducts.length < maxItems && <td className="p-4" />}
              </tr>

              {/* Location */}
              <tr className={highlightDifferences && hasDiffInRow((p) => p.location) ? 'bg-amber-50/50' : ''}>
                <td className="p-4 font-bold text-slate-700 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Location
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-4 text-slate-700 font-medium border-r border-slate-100 last:border-r-0">
                    {p.location}
                  </td>
                ))}
                {comparedProducts.length < maxItems && <td className="p-4" />}
              </tr>

              {/* Date Posted */}
              <tr>
                <td className="p-4 font-bold text-slate-700 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Date Posted
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-4 text-slate-500 border-r border-slate-100 last:border-r-0">
                    {formatDate(p.createdAt)}
                  </td>
                ))}
                {comparedProducts.length < maxItems && <td className="p-4" />}
              </tr>

              {/* Seller Information */}
              <tr className={highlightDifferences && hasDiffInRow((p) => p.seller?.name) ? 'bg-amber-50/50' : ''}>
                <td className="p-4 font-bold text-slate-700 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Seller
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-4 border-r border-slate-100 last:border-r-0">
                    <div className="flex items-center space-x-2">
                      <img
                        src={p.seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&q=80'}
                        alt={p.seller?.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-slate-800">{p.seller?.name}</p>
                        <p className="text-[10px] text-slate-400">★ {p.seller?.rating || '5.0'} rating</p>
                      </div>
                    </div>
                  </td>
                ))}
                {comparedProducts.length < maxItems && <td className="p-4" />}
              </tr>

              {/* Section Header: Dynamic Specifications */}
              <tr className="bg-slate-100/70">
                <td colSpan={comparedProducts.length + (comparedProducts.length < maxItems ? 2 : 1)} className="p-3 font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Technical Specifications
                </td>
              </tr>

              {/* Render dynamic specification rows */}
              {allSpecKeys.map((specKey) => {
                const isDiff = isSpecDiff(specKey);
                return (
                  <tr
                    key={specKey}
                    className={`transition-colors ${
                      highlightDifferences && isDiff ? 'bg-amber-50/70 font-semibold' : ''
                    }`}
                  >
                    <td className="p-4 font-bold text-slate-700 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {specKey}
                      {highlightDifferences && isDiff && (
                        <span className="ml-1 text-[9px] text-amber-600 font-extrabold uppercase">
                          (Differs)
                        </span>
                      )}
                    </td>
                    {comparedProducts.map((p) => {
                      const val = p.specifications?.[specKey] || '—';
                      return (
                        <td
                          key={p.id}
                          className="p-4 text-slate-800 border-r border-slate-100 last:border-r-0"
                        >
                          {val}
                        </td>
                      );
                    })}
                    {comparedProducts.length < maxItems && <td className="p-4" />}
                  </tr>
                );
              })}

              {/* Bottom Actions Row */}
              <tr className="bg-slate-50/80">
                <td className="p-4 font-bold text-slate-700 sticky left-0 bg-slate-50 z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  Actions
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-4 space-y-2 border-r border-slate-100 last:border-r-0">
                    <button
                      onClick={() => onOpenEnquiry && onOpenEnquiry(p)}
                      className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-xs transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Send Enquiry</span>
                    </button>
                    <Link
                      to={`/listings/${p.id}`}
                      className="w-full flex items-center justify-center space-x-1 py-1.5 px-3 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-lg border border-slate-200 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </Link>
                  </td>
                ))}
                {comparedProducts.length < maxItems && <td className="p-4" />}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Product to Comparison"
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <input
            type="text"
            value={modalSearch}
            onChange={(e) => setModalSearch(e.target.value)}
            placeholder="Search available listings to compare..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-500 focus:bg-white"
          />

          <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
            {candidateListings.length === 0 ? (
              <p className="text-center py-6 text-sm text-slate-400">
                No matching listings available to add.
              </p>
            ) : (
              candidateListings.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.title}</p>
                      <p className="text-xs text-primary-600 font-extrabold">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      addToCompare(item);
                      setAddModalOpen(false);
                    }}
                    className="px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold rounded-lg shrink-0 transition-colors"
                  >
                    Compare
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
