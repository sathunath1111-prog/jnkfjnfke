import { Calendar, Search, Filter, RefreshCw, X } from 'lucide-react';

export type QuickPeriod = 'today' | 'this_week' | 'this_month' | 'this_year' | 'custom' | 'all';

interface FinanceFiltersProps {
  quickPeriod: QuickPeriod;
  setQuickPeriod: (p: QuickPeriod) => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
  typeFilter: 'all' | 'income' | 'expense';
  setTypeFilter: (t: 'all' | 'income' | 'expense') => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  categoriesList: string[];
  onResetFilters: () => void;
}

export function FinanceFilters({
  quickPeriod,
  setQuickPeriod,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  searchQuery,
  setSearchQuery,
  categoriesList,
  onResetFilters,
}: FinanceFiltersProps) {
  const handlePeriodClick = (p: QuickPeriod) => {
    setQuickPeriod(p);
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    if (p === 'today') {
      setStartDate(todayStr);
      setEndDate(todayStr);
    } else if (p === 'this_week') {
      const firstDayOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
      setStartDate(firstDayOfWeek.toISOString().split('T')[0]);
      setEndDate(new Date().toISOString().split('T')[0]);
    } else if (p === 'this_month') {
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      setStartDate(`${year}-${month}-01`);
      setEndDate(todayStr);
    } else if (p === 'this_year') {
      const year = today.getFullYear();
      setStartDate(`${year}-01-01`);
      setEndDate(todayStr);
    } else if (p === 'all') {
      setStartDate('');
      setEndDate('');
    }
  };

  const hasActiveFilters =
    quickPeriod !== 'all' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    startDate !== '' ||
    endDate !== '';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
      {/* Top row: Quick Period Buttons & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-indigo-600" />
            Period:
          </span>

          {(['today', 'this_week', 'this_month', 'this_year', 'custom', 'all'] as const).map((p) => {
            const labelMap: Record<QuickPeriod, string> = {
              today: 'Today',
              this_week: 'This Week',
              this_month: 'This Month',
              this_year: 'This Year',
              custom: 'Custom Range',
              all: 'All Time'
            };

            const isSelected = quickPeriod === p;
            return (
              <button
                key={p}
                onClick={() => handlePeriodClick(p)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer border shrink-0 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {labelMap[p]}
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center space-x-1 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Date Pickers (Shown for custom or visible date range) */}
      {quickPeriod === 'custom' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
          <div>
            <label className="text-[10px] font-bold text-slate-600 block mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-900 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-600 block mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-900 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      {/* Filters Row: Search + Type + Category */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search note or category..."
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl pl-8 pr-8 py-2 focus:outline-none focus:border-indigo-500 focus:bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Type Filter */}
        <div className="flex items-center space-x-1 bg-slate-50 border border-slate-200 p-1 rounded-xl">
          <span className="text-[10px] font-bold text-slate-400 uppercase px-1">Type:</span>
          <button
            onClick={() => setTypeFilter('all')}
            className={`flex-1 text-[11px] font-bold py-1 px-2 rounded-lg transition ${
              typeFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTypeFilter('income')}
            className={`flex-1 text-[11px] font-bold py-1 px-2 rounded-lg transition ${
              typeFilter === 'income' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setTypeFilter('expense')}
            className={`flex-1 text-[11px] font-bold py-1 px-2 rounded-lg transition ${
              typeFilter === 'expense' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Expense
          </button>
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 focus:bg-white"
          >
            <option value="all">All Categories</option>
            {categoriesList.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
