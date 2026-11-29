import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ShieldCheck, HelpCircle, Mail, MapPin, Phone, Github, Twitter, Linkedin, Heart } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Upper Footer: Value Props */}
      <div className="border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Direct & Transparent</h4>
              <p className="text-xs text-slate-400">Connect straight with sellers without hidden fees or markups.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Side-by-Side Comparison</h4>
              <p className="text-xs text-slate-400">Evaluate up to 4 items simultaneously to make smart choices.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Community Driven</h4>
              <p className="text-xs text-slate-400">Verified buyer and seller profiles with ratings and reviews.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-700 to-blue-500 flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Market<span className="text-blue-500">Connect</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              MarketConnect is the premier modern classifieds portal for buying and selling products and services. Seamlessly publish advertisements, compare listings side by side, and establish trustworthy direct buyer-seller relationships.
            </p>
            <div className="pt-2 flex items-center space-x-3 text-slate-400">
              <a href="#github" className="p-2 bg-slate-900 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 bg-slate-900 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="p-2 bg-slate-900 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Explore Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/explore?category=${encodeURIComponent(c.name)}`}
                    className="hover:text-white transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/explore" className="hover:text-white transition-colors">
                  Explore Listings
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-white transition-colors">
                  Compare Products
                </Link>
              </li>
              <li>
                <Link to="/create-listing" className="hover:text-white transition-colors">
                  Post an Advertisement
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Help & Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start space-x-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>support@marketconnect.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>+1 (800) 555-MKTCON</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>Silicon Hills, Austin, Texas</span>
              </li>
              <li className="pt-2">
                <span className="inline-block px-2.5 py-1 bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 rounded-md text-[10px] font-medium">
                  System Status: 100% Operational
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MarketConnect Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">
              Terms & Conditions
            </a>
            <a href="#safety" className="hover:text-slate-400 transition-colors">
              Trust & Safety Guidelines
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
