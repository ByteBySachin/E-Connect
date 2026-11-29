import React, { useState } from 'react';
import {
  CheckCircle,
  Star,
  MapPin,
  Calendar,
  Phone,
  MessageSquare,
  Shield,
  Zap,
} from 'lucide-react';

export default function SellerCard({ seller, onOpenEnquiry }) {
  const [showPhone, setShowPhone] = useState(false);

  if (!seller) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
      {/* Seller Header */}
      <div className="flex items-start space-x-4">
        <img
          src={seller.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
          alt={seller.name}
          className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 shadow-sm"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1.5">
            <h3 className="text-base font-bold text-slate-900 truncate">{seller.name}</h3>
            {seller.verified && (
              <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-50 shrink-0" title="Verified Seller" />
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1.5 mt-1 text-xs">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="font-bold text-slate-900 ml-1">{seller.rating || '5.0'}</span>
            </div>
            <span className="text-slate-400">({seller.reviewCount || 0} reviews)</span>
          </div>

          <div className="flex items-center space-x-3 text-xs text-slate-500 mt-2">
            <span className="flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
              {seller.location}
            </span>
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
              Member {seller.memberSince}
            </span>
          </div>
        </div>
      </div>

      {/* Seller Metrics */}
      <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
        <div>
          <span className="text-slate-400 block text-[11px]">Response Rate</span>
          <span className="font-bold text-slate-800 flex items-center mt-0.5">
            <Zap className="w-3 h-3 text-amber-500 mr-1" />
            {seller.responseRate || '98%'}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block text-[11px]">Response Time</span>
          <span className="font-bold text-slate-800 mt-0.5 block">
            {seller.responseTime || 'Under 30 mins'}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <button
          onClick={onOpenEnquiry}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-semibold text-sm rounded-xl shadow-sm shadow-blue-500/20 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Send Enquiry to Seller</span>
        </button>

        <button
          onClick={() => setShowPhone(!showPhone)}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-primary-600" />
          <span>{showPhone ? seller.phone || '+1 (512) 555-0198' : 'Show Contact Number'}</span>
        </button>
      </div>

      {/* Safety Notice */}
      <div className="pt-2 border-t border-slate-100 flex items-start space-x-2.5 text-[11px] text-slate-400 leading-relaxed">
        <Shield className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <span>
          <strong>MarketConnect Safety:</strong> Meet in a well-lit public space, inspect the product in person, and never send advance wire payments.
        </span>
      </div>
    </div>
  );
}
