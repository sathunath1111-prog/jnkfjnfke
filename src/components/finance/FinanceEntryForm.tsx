import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit2, X, Check, AlertCircle, Sparkles } from 'lucide-react';
import { FinanceEntry } from '../../types';

interface FinanceEntryFormProps {
  editingEntry?: FinanceEntry | null;
  onSubmit: (data: { type: 'income' | 'expense'; amount: number; category: string; date: string; note?: string }) => Promise<void>;
  onCancelEdit?: () => void;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

const DEFAULT_CATEGORIES = [
  'Supplier Payment',
  'Ads / Marketing',
  'Software',
  'Shipping',
  'Salary',
  'Office',
  'Operations',
  'Shopify Sales',
  'Amazon FBA Payout',
  'Wholesale / B2B',
  'TikTok Shop Sales',
  'Other'
];

export function FinanceEntryForm({
  editingEntry,
  onSubmit,
  onCancelEdit,
  isOpenModal,
  onCloseModal
}: FinanceEntryFormProps) {
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>('Supplier Payment');
  const [customCategory, setCustomCategory] = useState<string>('');
  const [isCustomCategory, setIsCustomCategory] = useState<boolean>(false);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  useEffect(() => {
    if (editingEntry) {
      setType(editingEntry.type);
      setAmount(String(editingEntry.amount));
      setDate(editingEntry.date);
      setNote(editingEntry.note || '');
      
      if (DEFAULT_CATEGORIES.includes(editingEntry.category)) {
        setCategory(editingEntry.category);
        setIsCustomCategory(false);
      } else {
        setCategory('Other');
        setIsCustomCategory(true);
        setCustomCategory(editingEntry.category);
      }
    } else {
      resetForm();
    }
  }, [editingEntry]);

  const resetForm = () => {
    setType('expense');
    setAmount('');
    setCategory(type === 'income' ? 'Shopify Sales' : 'Supplier Payment');
    setCustomCategory('');
    setIsCustomCategory(false);
    setDate(new Date().toISOString().split('T')[0]);
    setNote('');
    setErrorMsg('');
  };

  const handleTypeChange = (newType: 'income' | 'expense') => {
    setType(newType);
    if (!editingEntry) {
      if (newType === 'income') {
        setCategory('Shopify Sales');
      } else {
        setCategory('Supplier Payment');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMsg('Please enter a valid amount greater than 0.');
      return;
    }

    const finalCategory = isCustomCategory ? customCategory.trim() : category;
    if (!finalCategory) {
      setErrorMsg('Please select or specify a transaction category.');
      return;
    }

    if (!date) {
      setErrorMsg('Please select a valid date.');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        type,
        amount: Number(parsedAmount.toFixed(2)),
        category: finalCategory,
        date,
        note: note.trim()
      });

      setSuccessMsg(editingEntry ? 'Transaction updated successfully!' : 'Transaction saved to MySQL database!');
      setTimeout(() => setSuccessMsg(''), 3000);

      if (!editingEntry) {
        resetForm();
      } else if (onCancelEdit) {
        onCancelEdit();
      }

      if (onCloseModal) {
        onCloseModal();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save transaction.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3 rounded-xl flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl flex items-center space-x-2 animate-fade-in">
          <Check className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Type Toggle */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1.5">
          Transaction Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition cursor-pointer border ${
              type === 'income'
                ? 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-500/20 shadow-xs'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="text-sm">+</span>
            <span>INCOME (Revenue)</span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition cursor-pointer border ${
              type === 'expense'
                ? 'bg-rose-600 text-white border-rose-600 ring-2 ring-rose-500/20 shadow-xs'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="text-sm">-</span>
            <span>EXPENSE (Outgoing)</span>
          </button>
        </div>
      </div>

      {/* Amount & Date Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1.5">
            Amount ($ USD) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">$</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl pl-7 pr-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1.5">
            Transaction Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Category Select */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1.5">
          Category <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          <select
            value={isCustomCategory ? 'Custom' : category}
            onChange={(e) => {
              if (e.target.value === 'Custom') {
                setIsCustomCategory(true);
              } else {
                setIsCustomCategory(false);
                setCategory(e.target.value);
              }
            }}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white"
          >
            {type === 'income' ? (
              <>
                <option value="Shopify Sales">Shopify Sales</option>
                <option value="Amazon FBA Payout">Amazon FBA Payout</option>
                <option value="Wholesale / B2B">Wholesale / B2B</option>
                <option value="TikTok Shop Sales">TikTok Shop Sales</option>
                <option value="Affiliate Commission">Affiliate Commission</option>
                <option value="Other">Other Income</option>
                <option value="Custom">+ Custom Category...</option>
              </>
            ) : (
              <>
                <option value="Supplier Payment">Supplier Payment</option>
                <option value="Ads / Marketing">Ads / Marketing</option>
                <option value="Software">Software & Subscriptions</option>
                <option value="Shipping">Shipping & Freight</option>
                <option value="Salary">Salary & VA Operations</option>
                <option value="Office">Office & Rent</option>
                <option value="Operations">Operations & Misc</option>
                <option value="Other">Other Expense</option>
                <option value="Custom">+ Custom Category...</option>
              </>
            )}
          </select>

          {isCustomCategory && (
            <input
              type="text"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              placeholder="Enter custom category name..."
              required
              className="w-full bg-indigo-50/50 border border-indigo-200 text-slate-900 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500"
            />
          )}
        </div>
      </div>

      {/* Note / Description */}
      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1.5">
          Note / Description <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Invoice #SUP-9921 for Air Fryers Batch 4..."
          className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white resize-none"
        />
      </div>

      {/* Buttons */}
      <div className="pt-2 flex items-center space-x-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`flex-1 text-white text-xs font-extrabold py-3 px-4 rounded-xl transition shadow-xs flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 ${
            type === 'income' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {editingEntry ? <Edit2 className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
          <span>{isSubmitting ? 'Saving...' : editingEntry ? 'Save Changes' : 'Add Transaction'}</span>
        </button>

        {editingEntry && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl transition cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-4 animate-scale-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-extrabold text-slate-900">
                {editingEntry ? 'Edit Finance Transaction' : 'Add Finance Entry'}
              </h3>
            </div>
            <button
              onClick={onCloseModal}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {formContent}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
        {editingEntry ? <Edit2 className="w-4 h-4 text-indigo-600" /> : <PlusCircle className="w-4 h-4 text-indigo-600" />}
        <h3 className="text-sm font-extrabold text-slate-900">
          {editingEntry ? 'Edit Transaction' : 'Add New Transaction'}
        </h3>
      </div>
      {formContent}
    </div>
  );
}
