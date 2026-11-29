import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PlusCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import ListingForm from '../components/listings/ListingForm';

export default function CreateListing() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-slate-700 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 font-medium">Post Advertisement</span>
      </nav>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-blue-600 text-white p-6 sm:p-8 rounded-3xl shadow-sm">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-md">
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Publish Free Classified Ad</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Create Your Advertisement
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Specify technical details, upload clear photos, set an attractive price, and connect directly with genuine local buyers.
          </p>
        </div>
      </div>

      {/* Form Component */}
      <ListingForm />
    </div>
  );
}
