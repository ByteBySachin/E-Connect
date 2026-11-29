import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { listingService } from '../services/listingService';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../utils/formatters';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Modal from '../components/common/Modal';
import ListingForm from '../components/listings/ListingForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function MyListings() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'active' | 'sold'
  const [deleteId, setDeleteId] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMyListings = async () => {
    setLoading(true);
    try {
      const myListings = await listingService.getMyListings();
      setListings(myListings);
    } catch (err) {
      console.warn('Fallback loading listings:', err.message);
      // Fallback: fetch all and filter by current user
      try {
        const res = await listingService.getListings();
        const all = res.listings || [];
        const mine = all.filter(
          (l) => l.seller?.email?.toLowerCase() === user?.email?.toLowerCase() || l.seller?.id === user?._id || l.userId === user?._id
        );
        setListings(mine);
      } catch (e) {
        console.error(e);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, [user]);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      await listingService.deleteListing(deleteId);
      toast.success('Advertisement deleted successfully.');
      fetchMyListings();
    } catch (err) {
      toast.error('Failed to delete advertisement: ' + err.message);
    }
  };

  const handleToggleStatus = async (item) => {
    const nextStatus = item.status === 'active' ? 'sold' : 'active';
    try {
      await listingService.updateStatus(item.id || item._id, nextStatus);
      toast.success(`Advertisement marked as ${nextStatus}!`);
      fetchMyListings();
    } catch (err) {
      toast.error('Failed to update status: ' + err.message);
    }
  };

  const filteredListings = listings.filter((l) => {
    if (activeTab === 'all') return true;
    return l.status === activeTab;
  });

  if (loading) {
    return <LoadingSpinner text="Loading your advertisements..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            My Advertisements
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your active classified ads, mark items as sold, or update specifications.
          </p>
        </div>

        <Link
          to="/create-listing"
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Ad</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200">
        {[
          { key: 'all', label: `All Ads (${listings.length})` },
          { key: 'active', label: `Active (${listings.filter((l) => l.status === 'active').length})` },
          { key: 'sold', label: `Sold / Closed (${listings.filter((l) => l.status === 'sold').length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${
              activeTab === tab.key
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Listings Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {filteredListings.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 space-y-3">
            <Package className="w-10 h-10 mx-auto text-slate-300" />
            <p>No advertisements found in this category.</p>
            <Link
              to="/create-listing"
              className="inline-block px-4 py-2 bg-primary-600 text-white font-bold rounded-lg"
            >
              Post an Advertisement Now
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Item</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date Posted</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredListings.map((item) => (
                  <tr key={item.id || item._id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3 min-w-[200px]">
                        <img
                          src={item.images?.[0]}
                          alt={item.title}
                          className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-200"
                        />
                        <div className="min-w-0">
                          <Link
                            to={`/listings/${item.id || item._id}`}
                            className="font-bold text-slate-900 hover:text-primary-600 line-clamp-1"
                          >
                            {item.title}
                          </Link>
                          <span className="text-[11px] text-slate-400 block">{item.location}</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-slate-600 font-medium">{item.categoryName || item.category?.name || item.category}</td>

                    <td className="p-4 font-black text-slate-900 text-sm">
                      {formatCurrency(item.price)}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors ${getStatusBadgeColor(
                          item.status
                        )}`}
                        title="Click to toggle Active / Sold"
                      >
                        {item.status} ↺
                      </button>
                    </td>

                    <td className="p-4 text-slate-500">{formatDate(item.createdAt)}</td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <Link
                          to={`/listings/${item.id || item._id}`}
                          className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-lg transition-colors"
                          title="View live ad"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit advertisement"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(item.id || item._id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete advertisement"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Listing Modal */}
      {editingItem && (
        <Modal
          isOpen={!!editingItem}
          onClose={() => {
            setEditingItem(null);
            fetchMyListings();
          }}
          title={`Edit Advertisement: ${editingItem.title}`}
          maxWidth="max-w-4xl"
        >
          <ListingForm initialData={editingItem} isEditing={true} />
        </Modal>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Advertisement"
        message="Are you sure you want to delete this listing? It will immediately be removed from search results, comparison matrices, and user favorites."
        confirmText="Yes, Delete Ad"
        confirmVariant="danger"
      />
    </div>
  );
}
