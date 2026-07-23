import { DollarSign, TrendingUp, TrendingDown, Layers, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface FinanceSummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  netProfit: number;
  transactionCount: number;
  selectedPeriodLabel?: string;
}

export function FinanceSummaryCards({
  totalIncome,
  totalExpense,
  netProfit,
  transactionCount,
  selectedPeriodLabel = 'Selected Period'
}: FinanceSummaryCardsProps) {
  const isProfit = netProfit >= 0;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Income Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-emerald-300 transition relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Income</span>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>

        <p className="text-2xl font-black text-slate-900 tracking-tight font-mono">
          {formatCurrency(totalIncome)}
        </p>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>{selectedPeriodLabel}</span>
          <span className="text-emerald-700 font-bold flex items-center">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> Incoming Revenue
          </span>
        </div>
      </div>

      {/* Total Expense Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-rose-300 transition relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Expense</span>
          <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
            <TrendingDown className="w-4 h-4" />
          </div>
        </div>

        <p className="text-2xl font-black text-slate-900 tracking-tight font-mono">
          {formatCurrency(totalExpense)}
        </p>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>{selectedPeriodLabel}</span>
          <span className="text-rose-700 font-bold flex items-center">
            <ArrowDownRight className="w-3 h-3 mr-0.5" /> Total Outgoing
          </span>
        </div>
      </div>

      {/* Net Profit / Loss Card */}
      <div className={`border rounded-2xl p-4 shadow-xs transition relative overflow-hidden ${
        isProfit
          ? 'bg-gradient-to-br from-indigo-900 to-slate-900 text-white border-indigo-900'
          : 'bg-gradient-to-br from-rose-950 to-slate-900 text-white border-rose-900'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider">Net Profit / Loss</span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
            isProfit ? 'bg-indigo-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
          }`}>
            <DollarSign className="w-4 h-4" />
          </div>
        </div>

        <p className="text-2xl font-black tracking-tight font-mono text-white">
          {formatCurrency(netProfit)}
        </p>

        <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
          <span className="text-slate-300">{selectedPeriodLabel}</span>
          <span className={`font-black px-2 py-0.5 rounded-full text-[10px] uppercase ${
            isProfit ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/30 text-rose-300 border border-rose-500/30'
          }`}>
            {isProfit ? '▲ NET PROFIT' : '▼ NET LOSS'}
          </span>
        </div>
      </div>

      {/* Transaction Count Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-slate-300 transition relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Transactions</span>
          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200">
            <Layers className="w-4 h-4" />
          </div>
        </div>

        <p className="text-2xl font-black text-slate-900 tracking-tight font-mono">
          {transactionCount}
        </p>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>Entries Processed</span>
          <span className="text-indigo-600 font-bold">100% Verified</span>
        </div>
      </div>
    </div>
  );
}
