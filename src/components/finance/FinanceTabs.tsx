import { ReceiptText, BarChart3, Download } from 'lucide-react';

export type FinanceTab = 'entry' | 'dashboard' | 'export';

interface FinanceTabsProps {
  activeTab: FinanceTab;
  setActiveTab: (tab: FinanceTab) => void;
  totalEntriesCount?: number;
}

export function FinanceTabs({ activeTab, setActiveTab, totalEntriesCount = 0 }: FinanceTabsProps) {
  const tabs = [
    {
      id: 'entry' as FinanceTab,
      label: '1. Entry & Transactions',
      icon: ReceiptText,
      badge: totalEntriesCount ? `${totalEntriesCount} Records` : null,
      desc: 'Add, Edit, Filter & Delete Entries'
    },
    {
      id: 'dashboard' as FinanceTab,
      label: '2. Dashboard & Analysis',
      icon: BarChart3,
      badge: 'Live Analytics',
      desc: 'Trends, Expense Breakdown & Period Growth'
    },
    {
      id: 'export' as FinanceTab,
      label: '3. Export & Reports',
      icon: Download,
      badge: 'CSV / .XLSX',
      desc: 'Download Filtered Statements & Summaries'
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-2 shadow-xs">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`p-3.5 rounded-xl transition-all text-left flex items-start justify-between cursor-pointer border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-700'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold tracking-tight">{t.label}</p>
                  <p className={`text-[10px] mt-0.5 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {t.desc}
                  </p>
                </div>
              </div>

              {t.badge && (
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
