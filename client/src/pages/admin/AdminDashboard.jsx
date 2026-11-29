import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Users,
  Package,
  AlertTriangle,
  FolderTree,
  TrendingUp,
  Trash2,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { categoryService } from '../../services/categoryService';
import { listingService } from '../../services/listingService';
import { formatCurrency, formatDate } from '../../utils/formatters';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview'); // 'overview' | 'users' | 'listings' | 'categories' | 'reports'
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [dashStats, userList, listingList, catList, reportList] = await Promise.all([
        adminService.getDashboard().catch(() => null),
        adminService.getUsers().catch(() => []),
        adminService.getListings().catch(() => []),
        categoryService.getCategories().catch(() => []),
        adminService.getReports().catch(() => []),
      ]);

      setStats(dashStats);
      setUsers(userList || []);
      setListings(listingList || []);
      setCategories(catList || []);
      setReports(reportList || []);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Moderate listing
  const handleDeleteListing = async (id) => {
    try {
      await listingService.deleteListing(id);
      toast.success('Listing removed by moderation team.');
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to remove listing: ' + err.message);
    }
  };

  const handleToggleFeatured = async (item) => {
    try {
      await adminService.updateListingStatus(item.id || item._id, { featured: !item.featured });
      toast.success(`Listing ${item.featured ? 'unfeatured' : 'promoted to Featured'}!`);
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to update listing: ' + err.message);
    }
  };

  // Resolve Report
  const handleResolveReport = async (reportId) => {
    try {
      await adminService.updateReportStatus(reportId, { status: 'resolved' });
      toast.success('Report resolved.');
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to resolve report: ' + err.message);
    }
  };

  // Toggle user active status
  const handleToggleUserStatus = async (user) => {
    try {
      await adminService.updateUserStatus(user.id || user._id, { isActive: !user.isActive });
      toast.success(`User ${user.isActive ? 'deactivated' : 'activated'}!`);
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to update user: ' + err.message);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Connecting to Admin Control Panel..." />;
  }

  // KPIs
  const totalUsersCount = stats?.totalUsers || users.length;
  const totalListingsCount = stats?.totalListings || listings.length;
  const activeListingsCount = stats?.activeListings || listings.filter((l) => l.status === 'active').length;
  const pendingReportsCount = stats?.pendingReports || reports.filter((r) => r.status !== 'resolved').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Platform Trust & Moderation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Admin Operations Center</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Oversee marketplace transactions, moderate product listings, manage reports, and supervise users.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
          Supervisor Access Active
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-400">Total Users</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalUsersCount}</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Registered accounts</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-400">Total Listings</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalListingsCount}</div>
          <p className="text-[11px] text-primary-600 font-semibold mt-1">Across 8 categories</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-400">Active Listings</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{activeListingsCount}</div>
          <p className="text-[11px] text-slate-400 mt-1">Live in marketplace</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold uppercase text-amber-600">Pending Reports</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{pendingReportsCount}</div>
          <p className="text-[11px] text-amber-600 font-semibold mt-1">Needs inspection</p>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 overflow-x-auto no-scrollbar">
        {[
          { key: 'overview', label: 'Overview', icon: TrendingUp },
          { key: 'users', label: `Users (${users.length})`, icon: Users },
          { key: 'listings', label: `Listings (${listings.length})`, icon: Package },
          { key: 'categories', label: `Categories (${categories.length})`, icon: FolderTree },
          { key: 'reports', label: `Reports (${pendingReportsCount})`, icon: AlertTriangle },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center space-x-2 px-4 py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
                tab === t.key
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab: Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Recent Safety Reports</h3>
            <div className="space-y-3">
              {reports.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">No reports submitted.</p>
              ) : (
                reports.slice(0, 5).map((rep) => (
                  <div key={rep.id || rep._id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>{rep.listingTitle}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700 border border-amber-200">
                        {rep.status}
                      </span>
                    </div>
                    <p className="text-slate-500">{rep.reason}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Platform Health & Database</h3>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                <span className="font-semibold text-emerald-800">MongoDB Database</span>
                <span className="text-emerald-700 font-bold">Connected & Operational</span>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between">
                <span className="font-semibold text-primary-800">REST API Engine</span>
                <span className="text-primary-700 font-bold">Node.js + Express.js</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Users Management */}
      {tab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Registered Community Accounts</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">User</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Joined</th>
                  <th className="p-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id || u._id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="font-bold text-slate-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.role === 'admin' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-primary-700'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{u.location}</td>
                    <td className="p-4 text-slate-500">{u.memberSince}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleToggleUserStatus(u)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                          u.isActive !== false ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {u.isActive !== false ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Listings Moderation */}
      {tab === 'listings' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Marketplace Advertisements Moderation</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Item</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Seller</th>
                  <th className="p-4">Featured</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {listings.map((item) => (
                  <tr key={item.id || item._id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={item.images?.[0]}
                          alt={item.title}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                        />
                        <span className="font-bold text-slate-900 truncate max-w-xs">{item.title}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600">{item.category}</td>
                    <td className="p-4 font-black text-slate-900">{formatCurrency(item.price)}</td>
                    <td className="p-4 text-slate-600">{item.seller?.name}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleFeatured(item)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                          item.featured
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                      >
                        {item.featured ? '★ Featured' : 'Normal'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleDeleteListing(item.id || item._id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                          title="Remove Advertisement"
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
        </div>
      )}

      {/* Tab: Categories & Specs */}
      {tab === 'categories' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Supported Categories & Dynamic Spec Models</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div key={cat.id || cat._id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">{cat.name}</h4>
                <p className="text-xs text-slate-500">{cat.count || 0} listings live</p>
                <div className="pt-2 border-t border-slate-200">
                  <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider block mb-1">
                    Dynamic Specs ({cat.specFields?.length || 0}):
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cat.specFields?.map((sf) => (
                      <span key={sf.key} className="px-1.5 py-0.5 bg-white text-slate-600 border border-slate-200 rounded text-[10px]">
                        {sf.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Reports */}
      {tab === 'reports' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">User Safety Reports</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {reports.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No reports pending inspection.</p>
            ) : (
              reports.map((r) => (
                <div key={r.id || r._id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-sm">{r.listingTitle}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        r.status === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-slate-600">Reason: <strong>{r.reason}</strong></p>
                    <p className="text-[11px] text-slate-400">Reported by: {r.reportedBy} • {formatDate(r.date)}</p>
                  </div>

                  {r.status !== 'resolved' && (
                    <button
                      onClick={() => handleResolveReport(r.id || r._id)}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shrink-0"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
