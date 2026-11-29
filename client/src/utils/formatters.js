// Utility formatters for MarketConnect

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return formatDate(dateString);
};

export const getConditionBadgeColor = (condition) => {
  switch (condition) {
    case 'Brand New':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Like New':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Used - Excellent':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    case 'Used - Good':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Used - Fair':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};

export const getStatusBadgeColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'active':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'sold':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'pending':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'responded':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'closed':
      return 'bg-slate-100 text-slate-500 border-slate-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
