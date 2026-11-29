import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function CategoryCard({ category }) {
  if (!category) return null;

  // Dynamically resolve icon from Lucide React
  const IconComponent = Icons[category.icon] || Icons.LayoutGrid || Icons.Grid;

  return (
    <Link
      to={`/explore?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col items-center justify-center p-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-card-hover hover:border-primary-300 transition-all duration-300 transform hover:-translate-y-1 text-center overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-0 -mr-6 -mt-6 w-20 h-20 bg-blue-50/50 rounded-full group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      {/* Category Icon */}
      <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-primary-600 text-slate-700 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs mb-3.5 group-hover:rotate-3">
        <IconComponent className="w-7 h-7" />
      </div>

      {/* Category Name & Count */}
      <h3 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
        {category.name}
      </h3>
      <p className="text-xs text-slate-400 mt-1">
        {category.count} listings
      </p>
    </Link>
  );
}
