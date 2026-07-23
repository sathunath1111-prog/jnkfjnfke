import { useState } from 'react';
import {
  Edit2,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  Sparkles
} from 'lucide-react';
import { FinanceEntry } from '../../types';

interface FinanceEntryTableProps {
  entries: FinanceEntry[];
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSortChange: (field: string) => void;
  onEdit: (entry: FinanceEntry) => void;
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
  totalIncome?: number;
  totalExpense?: number;
  netProfit?: number;
}

export function FinanceEntryTable({
  entries,
  total,
  page,
  totalPages,
  onPageChange,
  sortBy,
  sortOrder,
  onSortChange,
  onEdit,
  onDelete,
  isLoading = false,
  totalIncome = 0,
  totalExpense = 0,
  netProfit = 0
}: FinanceEntryTableProps) {
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const confirmDelete = async () => {
    if (!deleteCandidateId) return;
    try {
      setIsDeleting(true);
      await onDelete(deleteCandidateId);
      setDeleteCandidateId(null);
    } catch (err) {
      console.error('Failed to delete entry:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(val);
  };

  const renderSortIcon = (field: string) => {
    if (sortBy !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-60 group-hover:opacity-100" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-3 h-3 text-indigo-600 font-bold" />
    ) : (
      <ArrowDown className="w-3 h-3 text-indigo-600 font-bold" />
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs space-y-0">
      {/* Table Header Summary Banner */}
      <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
            Transaction Records ({total} Total)
          </h3>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 font-extrabold px-2.5 py-1 rounded-lg">
            Income: {formatCurrency(totalIncome)}
          </span>
          <span className="text-rose-700 bg-rose-50 border border-rose-200 font-extrabold px-2.5 py-1 rounded-lg">
            Expense: {formatCurrency(totalExpense)}
          </span>
          <span
            className={`font-black px-2.5 py-1 rounded-lg border ${
              netProfit >= 0
                ? 'text-indigo-700 bg-indigo-50 border-indigo-200'
                : 'text-amber-700 bg-amber-50 border-amber-200'
            }`}
          >
            Net: {formatCurrency(netProfit)}
          </span>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <th
                onClick={() => onSortChange('date')}
                className="py-3 px-4 cursor-pointer hover:bg-slate-200/60 transition group"
              >
                <div className="flex items-center space-x-1">
                  <span>Date</span>
                  {renderSortIcon('date')}
                </div>
              </th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Category</th>
              <th
                onClick={() => onSortChange('amount')}
                className="py-3 px-4 text-right cursor-pointer hover:bg-slate-200/60 transition group"
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>Amount</span>
                  {renderSortIcon('amount')}
                </div>
              </th>
              <th className="py-3 px-4">Note / Description</th>
              <th className="py-3 px-4">Created At</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-slate-700">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-xs font-semibold">Loading transactions from MySQL database...</p>
                  </div>
                </td>
              </tr>
            ) : entries.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Calendar className="w-8 h-8 text-slate-300" />
                    <p className="text-xs font-bold text-slate-700">No finance entries found.</p>
                    <p className="text-[11px] text-slate-400">
                      Try adjusting your date range or add a new transaction using the form.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              entries.map((entry) => {
                const isIncome = entry.type === 'income';

                return (
                  <tr key={entry.id} className="hover:bg-slate-50/80 transition group">
                    {/* Date */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                      {entry.date}
                    </td>

                    {/* Type Badge */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                          isIncome
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        {isIncome ? (
                          <TrendingUp className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-rose-600" />
                        )}
                        <span>{entry.type}</span>
                      </span>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 font-extrabold text-slate-800 whitespace-nowrap">
                      {entry.category}
                    </td>

                    {/* Amount */}
                    <td className={`py-3.5 px-4 text-right font-mono font-black text-sm whitespace-nowrap ${
                      isIncome ? 'text-emerald-700' : 'text-rose-700'
                    }`}>
                      {isIncome ? '+' : '-'}{formatCurrency(entry.amount)}
                    </td>

                    {/* Note */}
                    <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate" title={entry.note}>
                      {entry.note || <span className="text-slate-300 italic">—</span>}
                    </td>

                    {/* Created At */}
                    <td className="py-3.5 px-4 text-slate-400 text-[10px] font-mono whitespace-nowrap">
                      {entry.createdAt ? new Date(entry.createdAt).toLocaleDateString() : 'N/A'}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center space-x-1">
                        <button
                          onClick={() => onEdit(entry)}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition cursor-pointer"
                          title="Edit Transaction"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setDeleteCandidateId(entry.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                          title="Delete Transaction"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-3 flex items-center justify-between text-xs text-slate-600">
          <div>
            Showing Page <strong className="text-slate-900">{page}</strong> of{' '}
            <strong className="text-slate-900">{totalPages}</strong> ({total} records total)
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteCandidateId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-5 shadow-2xl space-y-4 animate-scale-in">
            <div className="flex items-center space-x-3 text-rose-600">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-extrabold text-slate-900">Confirm Transaction Delete</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to permanently delete this finance entry? This action will update your database records.
            </p>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setDeleteCandidateId(null)}
                disabled={isDeleting}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer shadow-xs disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete Entry'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
