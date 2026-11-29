import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  CheckCircle,
  Clock,
  MessageSquare,
  PlusCircle,
  Eye,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { listingService } from '../services/listingService';
import { enquiryService } from '../services/enquiryService';
import { formatCurrency, formatRelativeTime, getStatusBadgeColor } from '../utils/formatters';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Dashboard() {
  const { user } = useAuth();
  const [userListings, setUserListings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [myListings, enqList] = await Promise.all([
          listingService.getMyListings().catch(() => []),
          enquiryService.getEnquiries('all').catch(() => []),
        ]);
        setUserListings(myListings || []);
        setEnquiries(enqList || []);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, [user]);

  const activeCount = userListings.filter((l) => l.status === 'active').length;
  const soldCount = userListings.filter((l) => l.status === 'sold').length;

  if (loading) {
    return <LoadingSpinner text="Loading dashboard statistics..." />;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Welcome back, {user?.name || 'Member'}!
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Here is what's happening with your marketplace advertisements and enquiries today.
          </p>
        </div>
        <Link
          to="/create-listing"
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow-sm shadow-blue-500/20 transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post Advertisement</span>
        </Link>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Listings */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Ads
            </span>
            <div className="p-2 bg-blue-50 text-primary-600 rounded-xl">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{userListings.length}</div>
          <p className="text-[11px] text-slate-400 mt-1">Published ads</p>
        </div>

        {/* Active Listings */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Active Ads
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{activeCount}</div>
          <p className="text-[11px] text-slate-400 mt-1">Live in marketplace</p>
        </div>

        {/* Sold Listings */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Closed / Sold
            </span>
            <div className="p-2 bg-slate-100 text-slate-600 rounded-xl">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{soldCount}</div>
          <p className="text-[11px] text-slate-400 mt-1">Successfully closed</p>
        </div>

        {/* Total Enquiries */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Enquiries
            </span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{enquiries.length}</div>
          <p className="text-[11px] text-slate-400 mt-1">Received & sent</p>
        </div>
      </div>

      {/* Two Column Grid: Recent Ads & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Listings */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
              <Package className="w-4 h-4 text-primary-600" />
              <span>Your Recent Advertisements</span>
            </h3>
            <Link
              to="/my-listings"
              className="text-xs font-bold text-primary-600 hover:text-primary-800"
            >
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {userListings.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">
                You have not published any advertisements yet.
              </p>
            ) : (
              userListings.slice(0, 4).map((item) => (
                <div
                  key={item.id || item._id}
                  className="flex items-center justify-between p-3 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-100 transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-cover bg-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <Link
                        to={`/listings/${item.id || item._id}`}
                        className="text-xs font-bold text-slate-900 hover:text-primary-600 truncate block"
                      >
                        {item.title}
                      </Link>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs font-extrabold text-primary-600">
                          {formatCurrency(item.price)}
                        </span>
                        <span
                          className={`px-1.5 py-0.2 rounded text-[10px] font-bold border ${getStatusBadgeColor(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/listings/${item.id || item._id}`}
                    className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-white rounded-lg transition-colors shrink-0"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Enquiries */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-primary-600" />
              <span>Recent Enquiries</span>
            </h3>
            <Link
              to="/enquiries"
              className="text-xs font-bold text-primary-600 hover:text-primary-800"
            >
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {enquiries.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">
                No active enquiries at this time.
              </p>
            ) : (
              enquiries.slice(0, 4).map((enq) => (
                <div
                  key={enq.id || enq._id}
                  className="p-3 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-100 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">
                      {enq.type === 'received' ? enq.buyer?.name : `To: ${enq.seller?.name}`}
                    </span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-bold border ${getStatusBadgeColor(
                        enq.status
                      )}`}
                    >
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1 italic">
                    "{enq.message}"
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span className="truncate max-w-[180px]">{enq.productTitle}</span>
                    <span>{formatRelativeTime(enq.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
