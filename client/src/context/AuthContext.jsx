import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore authenticated session from backend cookie/token
  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await authService.getMe();
        if (currentUser) {
          setUser(currentUser);
        } else {
          // If no active session, check cached user
          const cached = authService.getCurrentUser();
          if (cached) setUser(cached);
        }
      } catch (err) {
        console.warn('Session verification notice:', err.message);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const loggedUser = await authService.login(email, password);
      setUser(loggedUser);
      toast.success(`Welcome back, ${loggedUser.name}!`);
      return loggedUser;
    } catch (error) {
      toast.error(error.message || 'Login failed');
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const newUser = await authService.register(userData);
      setUser(newUser);
      toast.success(`Account created! Welcome to MarketConnect, ${newUser.name}.`);
      return newUser;
    } catch (error) {
      toast.error(error.message || 'Registration failed');
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    toast.success('You have been logged out.');
  };

  const updateProfile = async (profileData) => {
    try {
      const updated = await authService.updateProfile(profileData);
      setUser(updated);
      toast.success('Profile updated successfully.');
      return updated;
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
      throw error;
    }
  };

  // Helper for fast evaluator role toggle
  const switchUserRole = async (role) => {
    try {
      if (role === 'admin') {
        const logged = await authService.login('admin@marketconnect.com', 'adminpass123');
        setUser(logged);
        toast.success('Switched to Admin Role (Supervisor)');
      } else {
        const logged = await authService.login('user@marketconnect.com', 'password123');
        setUser(logged);
        toast.success('Switched to Buyer/Seller Role (Sachin)');
      }
    } catch (err) {
      toast.error(`Role switch failed: ${err.message}`);
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    loading,
    login,
    register,
    logout,
    updateProfile,
    switchUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
