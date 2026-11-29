import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Layers, Mail, Lock, ArrowRight, ShieldCheck, User, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Auth() {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Register state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [registerSubmitting, setRegisterSubmitting] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginSubmitting(true);
    try {
      await login(loginEmail, loginPassword);
      navigate(from, { replace: true });
    } catch (_) {
      // toast handled in auth context
    } finally {
      setLoginSubmitting(false);
    }
  };

  const handleRegisterChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setRegisterSubmitting(true);
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (_) {
      // toast handled in auth context
    } finally {
      setRegisterSubmitting(false);
    }
  };

  const fillBuyerSeller = () => {
    setLoginEmail('user@marketconnect.com');
    setLoginPassword('password123');
  };

  const fillAdmin = () => {
    setLoginEmail('admin@marketconnect.com');
    setLoginPassword('adminpass123');
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200/80 shadow-card p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2 mb-6">
          <Link to="/" className="inline-flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-700 to-blue-500 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-slate-900">
              Market<span className="text-primary-600">Connect</span>
            </span>
          </Link>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h2>
          <p className="text-xs text-slate-500">
            {mode === 'login'
              ? 'Sign in to manage your advertisements, enquiries, and comparison lists.'
              : 'Join MarketConnect to start buying and selling instantly.'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center space-x-4 mb-4">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`px-4 py-2 rounded-xl transition-colors text-sm ${mode === 'login' ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`px-4 py-2 rounded-xl transition-colors text-sm ${mode === 'register' ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            Register
          </button>
        </div>

        {mode === 'login' ? (
          <>
            {/* Demo Fast‑Fill Pills */}
            <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-2xl text-xs space-y-2 mb-4">
              <div className="flex items-center space-x-1.5 text-primary-700 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Fast Reviewer Login:</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={fillBuyerSeller}
                  className="flex-1 py-1.5 px-2 bg-white hover:bg-blue-100 text-slate-700 font-semibold rounded-lg border border-blue-200 transition-colors text-[11px]"
                >
                  Buyer / Seller User
                </button>
                <button
                  type="button"
                  onClick={fillAdmin}
                  className="flex-1 py-1.5 px-2 bg-white hover:bg-amber-100 text-slate-700 font-semibold rounded-lg border border-amber-200 transition-colors text-[11px]"
                >
                  Admin Supervisor
                </button>
              </div>
            </div>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-xs font-bold text-primary-600 hover:text-primary-800">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loginSubmitting}
                className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{loginSubmitting ? 'Authenticating...' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="text-center text-xs text-slate-500 mt-4">
              Don't have an account yet?{' '}
              <button type="button" onClick={() => setMode('register')} className="font-bold text-primary-600 hover:text-primary-800">
                Create an account
              </button>
            </p>
          </>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleRegisterChange}
                  placeholder="e.g. John Doe"
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleRegisterChange}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleRegisterChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleRegisterChange}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleRegisterChange}
                  placeholder="Re-type your password"
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={registerSubmitting}
              className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{registerSubmitting ? 'Creating Account...' : 'Register Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center text-xs text-slate-500 mt-4">
              Already registered?{' '}
              <button type="button" onClick={() => setMode('login')} className="font-bold text-primary-600 hover:text-primary-800">
                Sign In here
              </button>
            </p>
          </form>
        )}
        {/* Footer links */}
        <p className="text-center text-xs text-slate-500 mt-4">
          By continuing, you agree to our{' '}
          <Link to="/terms" className="font-bold text-primary-600 hover:text-primary-800">
            Terms of Service
          </Link>{' '}and{' '}
          <Link to="/privacy" className="font-bold text-primary-600 hover:text-primary-800">
            Privacy Policy
          </Link>.
        </p>
      </div>
    </div>
  );
}
