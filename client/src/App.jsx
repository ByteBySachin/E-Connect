import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { ListingProvider } from './context/ListingContext';
import { ComparisonProvider } from './context/ComparisonContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

// Pages
import Auth from './pages/Auth';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ExploreListings from './pages/ExploreListings';
import ListingDetails from './pages/ListingDetails';
import CompareProducts from './pages/CompareProducts';
import CreateListing from './pages/CreateListing';
import Dashboard from './pages/Dashboard';
import MyListings from './pages/MyListings';
import Enquiries from './pages/Enquiries';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import AdminDashboard from './pages/admin/AdminDashboard';

// Main App Layout Wrapper with sticky Navbar and Footer
function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ListingProvider>
          <ComparisonProvider>
            {/* Global Toast Notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  background: '#0F172A',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  borderRadius: '12px',
                  padding: '12px 16px',
                },
                success: {
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#FFFFFF',
                  },
                },
              }}
            />

            <Routes>
              {/* Public & Core Marketplace Routes with Header & Footer */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<ExploreListings />} />
                <Route path="/listings/:id" element={<ListingDetails />} />
                <Route path="/compare" element={<CompareProducts />} />

                {/* Authentication Routes */}
                <Route path="/login" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Post Ad Route */}
                <Route path="/create-listing" element={<CreateListing />} />

                {/* Protected User Dashboard Routes */}
                <Route
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/my-listings" element={<MyListings />} />
                  <Route path="/enquiries" element={<Enquiries />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>

                {/* Admin Management Route */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />

                {/* Catch-all redirect to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </ComparisonProvider>
        </ListingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
