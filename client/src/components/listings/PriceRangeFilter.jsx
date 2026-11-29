import React from 'react';
import { DollarSign } from 'lucide-react';

export default function PriceRangeFilter({ minPrice, maxPrice, onChange }) {
  const quickRanges = [
    { label: 'Under $100', min: '', max: '100' },
    { label: '$100 - $500', min: '100', max: '500' },
    { label: '$500 - $2,000', min: '500', max: '2000' },
    { label: '$2,000+', min: '2000', max: '' },
  ];

  const handleMinChange = (e) => {
    onChange({ minPrice: e.target.value, maxPrice });
  };

  const handleMaxChange = (e) => {
    onChange({ minPrice, maxPrice: e.target.value });
  };

  const handleQuickSelect = (range) => {
    onChange({ minPrice: range.min, maxPrice: range.max });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <DollarSign className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="number"
            value={minPrice || ''}
            onChange={handleMinChange}
            placeholder="Min"
            min="0"
            className="w-full pl-7 pr-2 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500 focus:bg-white"
          />
        </div>
        <span className="text-slate-400 text-xs">to</span>
        <div className="relative flex-1">
          <DollarSign className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="number"
            value={maxPrice || ''}
            onChange={handleMaxChange}
            placeholder="Max"
            min="0"
            className="w-full pl-7 pr-2 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Quick Pills */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {quickRanges.map((r) => {
          const isSelected = String(minPrice || '') === r.min && String(maxPrice || '') === r.max;
          return (
            <button
              key={r.label}
              type="button"
              onClick={() => handleQuickSelect(r)}
              className={`px-2 py-1 text-[11px] rounded-md transition-colors ${
                isSelected
                  ? 'bg-primary-600 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
