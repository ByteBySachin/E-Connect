import React, { useState, useEffect } from 'react';
import { MessageSquare, CheckCircle, Clock, Send, ShieldCheck } from 'lucide-react';
import { enquiryService } from '../services/enquiryService';
import { formatCurrency, formatRelativeTime, getStatusBadgeColor } from '../utils/formatters';
import Modal from '../components/common/Modal';
import toast from 'react-hot-toast';

export default function Enquiries() {
  const [tab, setTab] = useState('received'); // 'received' | 'sent'
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Response Modal State
  const [activeEnquiry, setActiveEnquiry] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const data = await enquiryService.getEnquiries(tab);
      setEnquiries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [tab]);

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeEnquiry) return;

    setSubmitting(true);
    try {
      await enquiryService.respondToEnquiry(activeEnquiry.id || activeEnquiry._id, replyText.trim());
      toast.success('Response dispatched to buyer!');
      setActiveEnquiry(null);
      setReplyText('');
      fetchEnquiries();
    } catch {
      toast.error('Failed to submit response.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Enquiries & Communications
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review buyer questions, negotiate proposals, and keep track of your active marketplace conversations.
        </p>

        {/* Tab switcher */}
        <div className="flex items-center space-x-3 mt-6 border-b border-slate-100">
          <button
            onClick={() => setTab('received')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors ${
              tab === 'received'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Received Enquiries (As Seller)
          </button>
          <button
            onClick={() => setTab('sent')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors ${
              tab === 'sent'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Sent Enquiries (As Buyer)
          </button>
        </div>
      </div>

      {/* Enquiries List */}
      <div className="space-y-4">
        {enquiries.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-12 text-center text-xs text-slate-400">
            <MessageSquare className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p>No enquiries found in this tab.</p>
          </div>
        ) : (
          enquiries.map((enq) => (
            <div
              key={enq.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4 hover:shadow-card-hover transition-all"
            >
              {/* Top Row: Product Mini Info & Status */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <img
                    src={enq.productImage}
                    alt={enq.productTitle}
                    className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-200"
                  />
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{enq.productTitle}</h3>
                    <p className="text-xs font-black text-primary-600">
                      {formatCurrency(enq.productPrice)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${getStatusBadgeColor(
                      enq.status
                    )}`}
                  >
                    {enq.status}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {formatRelativeTime(enq.createdAt)}
                  </span>
                </div>
              </div>

              {/* Message Block */}
              <div className="text-xs space-y-2">
                <div className="flex items-center justify-between text-slate-700 font-semibold">
                  <span>
                    {tab === 'received' ? `From: ${enq.buyer?.name}` : `To: ${enq.seller?.name}`}
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    {tab === 'received' ? enq.buyer?.email : enq.seller?.email}
                  </span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-slate-800 leading-relaxed">
                  "{enq.message}"
                </div>
              </div>

              {/* Response Block if already replied */}
              {enq.response && (
                <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl space-y-1 text-xs">
                  <span className="font-bold text-primary-700 block text-[11px]">
                    Seller Response:
                  </span>
                  <p className="text-slate-800 leading-relaxed">{enq.response}</p>
                </div>
              )}

              {/* Action Button for Seller */}
              {tab === 'received' && enq.status !== 'responded' && (
                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      setActiveEnquiry(enq);
                      setReplyText('');
                    }}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Reply to Enquiry</span>
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Response Modal */}
      {activeEnquiry && (
        <Modal
          isOpen={!!activeEnquiry}
          onClose={() => setActiveEnquiry(null)}
          title={`Reply to ${activeEnquiry.buyer?.name}`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSendReply} className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-200">
              <span className="font-bold block text-slate-800 mb-1">Original Question:</span>
              "{activeEnquiry.message}"
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Your Response
              </label>
              <textarea
                rows="4"
                required
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply, answer questions regarding availability or suggest meetup details..."
                className="w-full px-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Reply'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
