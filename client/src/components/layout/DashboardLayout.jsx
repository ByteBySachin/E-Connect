import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Heart,
  User,
  LogOut,
  ShieldCheck,
  PlusCircle,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DashboardLayout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'My Listings', to: '/my-listings', icon: Package },
    { name: 'My Enquiries', to: '/enquiries', icon: MessageSquare },
    { name: 'Saved Favorites', to: '/favorites', icon: Heart },
    { name: 'Profile Settings', to: '/profile', icon: User },
  ];

  return (
    <div className="min-h-[calc(100vh-140px)] bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Dashboard Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-6 sticky top-24">
              {/* User Mini Profile */}
              <div className="flex items-center space-x-3.5 pb-5 border-b border-slate-100">
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'}
                  alt={user?.name || 'User'}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-primary-100 shadow-xs"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{user?.name}</h3>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-primary-700 rounded-md">
                    {isAdmin ? 'Admin Supervisor' : 'Buyer & Seller'}
                  </span>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-primary-600 text-white shadow-sm shadow-blue-500/20'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}

                {isAdmin && (
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-amber-600 text-white'
                          : 'text-amber-700 bg-amber-50/80 hover:bg-amber-100/80'
                      }`
                    }
                  >
                    <div className="flex items-center space-x-3">
                      <ShieldCheck className="w-4 h-4 text-amber-600" />
                      <span>Admin Control</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </NavLink>
                )}
              </nav>

              {/* Quick Action Button */}
              <div className="pt-2">
                <NavLink
                  to="/create-listing"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
                >
                  <PlusCircle className="w-4 h-4 text-blue-400" />
                  <span>Post New Ad</span>
                </NavLink>
              </div>

              {/* Logout */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-3.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Content Area */}
          <main className="lg:col-span-3">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
