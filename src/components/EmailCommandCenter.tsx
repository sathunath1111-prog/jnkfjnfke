import { useState } from 'react';
import { Mail, Sparkles, Send, CheckCircle, Clock, AlertTriangle, ShieldCheck, RefreshCw, Bot } from 'lucide-react';
import { EmailMessage } from '../types';

interface EmailCommandCenterProps {
  emails: EmailMessage[];
  onDraftReplyWithAI: (email: EmailMessage) => Promise<void>;
  onSendEmailReply: (emailId: string) => void;
}

export function EmailCommandCenter({
  emails,
  onDraftReplyWithAI,
  onSendEmailReply,
}: EmailCommandCenterProps) {
  const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(emails[0] || null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isDrafting, setIsDrafting] = useState(false);
  const [customDraftText, setCustomDraftText] = useState('');

  const filteredEmails = emails.filter(
    (e) => filterCategory === 'all' || e.category === filterCategory
  );

  const handleAIDraftClick = async () => {
    if (!selectedEmail) return;
    setIsDrafting(true);
    await onDraftReplyWithAI(selectedEmail);
    setIsDrafting(false);
  };

  const getCategoryBadge = (cat: EmailMessage['category']) => {
    switch (cat) {
      case 'supplier_app':
        return <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">Supplier Application</span>;
      case 'price_alert':
        return <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">Price / MAP Alert</span>;
      case 'customer_support':
        return <span className="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">Customer Support</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">General</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">Smart Email Command Center & AI Triage</h2>
          </div>
          <p className="text-slate-500 text-xs mt-1">
            Pulse-EmailAgent reads, categorizes, prioritizes, and drafts responses for B2B supplier inquiries & customer support.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <Bot className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-medium text-slate-700">Auto-Draft: <strong className="text-emerald-700">ENABLED</strong></span>
        </div>
      </div>

      {/* Main Mail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inbox Column */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col space-y-3 shadow-sm">
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
            {['all', 'supplier_app', 'price_alert', 'customer_support'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-2.5 py-1 rounded-lg capitalize whitespace-nowrap text-[11px] font-medium transition cursor-pointer ${
                  filterCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="space-y-2 overflow-y-auto max-h-[540px] pr-1">
            {filteredEmails.map((email) => (
              <div
                key={email.id}
                onClick={() => {
                  setSelectedEmail(email);
                  setCustomDraftText(email.suggestedReply || '');
                }}
                className={`p-3.5 rounded-xl border transition cursor-pointer ${
                  selectedEmail?.id === email.id
                    ? 'bg-emerald-50/80 border-emerald-300 shadow-xs'
                    : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{email.sender}</h4>
                    <p className="text-[11px] font-medium text-slate-700 truncate max-w-[180px] mt-0.5">{email.subject}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">{email.receivedAt.split(' ')[1]}</span>
                </div>

                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{email.snippet}</p>

                <div className="mt-2.5 flex items-center justify-between">
                  {getCategoryBadge(email.category)}
                  {email.replyStatus === 'sent' ? (
                    <span className="text-[10px] text-emerald-700 flex items-center gap-1 font-semibold">
                      <CheckCircle className="w-3 h-3" /> Sent
                    </span>
                  ) : (
                    <span className="text-[10px] text-amber-600 flex items-center gap-1 font-semibold">
                      <Clock className="w-3 h-3" /> Drafted
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Email Message & Response Editor Workspace */}
        {selectedEmail ? (
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">From: <strong className="text-slate-800">{selectedEmail.senderEmail}</strong></span>
                <span className="text-xs text-slate-400">{selectedEmail.receivedAt}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{selectedEmail.subject}</h3>
              <div className="flex items-center space-x-2">
                {getCategoryBadge(selectedEmail.category)}
                <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded font-medium">
                  Priority: {selectedEmail.priority.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Email Body */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
              {selectedEmail.fullText}
            </div>

            {/* AI Response Generator Box */}
            <div className="bg-slate-50 border border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-xs font-bold text-slate-900">Pulse-EmailAgent Auto-Drafted Response</h4>
                </div>

                <button
                  onClick={handleAIDraftClick}
                  disabled={isDrafting}
                  className="text-xs text-emerald-700 hover:text-emerald-800 font-medium flex items-center space-x-1 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isDrafting ? 'animate-spin' : ''}`} />
                  <span>Regenerate with AI</span>
                </button>
              </div>

              <textarea
                rows={5}
                value={customDraftText || selectedEmail.suggestedReply || ''}
                onChange={(e) => setCustomDraftText(e.target.value)}
                placeholder="AI response draft..."
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500 leading-relaxed font-mono"
              />

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-500">
                  Status: <strong className="text-amber-600">{selectedEmail.replyStatus.toUpperCase()}</strong>
                </span>

                <button
                  onClick={() => onSendEmailReply(selectedEmail.id)}
                  disabled={selectedEmail.replyStatus === 'sent'}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-xs flex items-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{selectedEmail.replyStatus === 'sent' ? 'Response Sent' : 'Approve & Send Email'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-400 shadow-sm">
            <Mail className="w-12 h-12 text-slate-400 mb-2" />
            <p className="text-sm font-semibold text-slate-500">Select an email to view body and AI response draft</p>
          </div>
        )}
      </div>
    </div>
  );
}
