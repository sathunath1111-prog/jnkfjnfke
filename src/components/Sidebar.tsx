import React, { useState, useEffect } from 'react';
import {
  Zap,
  Building2,
  Mail,
  Package,
  RefreshCw,
  Share2,
  Search,
  Workflow,
  Terminal,
  BarChart3,
  ChevronRight,
  ChevronDown,
  ShieldAlert,
  Layers,
  OctagonX,
  FileSpreadsheet,
  UserCheck,
  Database,
  Bot,
  Shield,
  Smartphone,
  ShoppingBag,
  Newspaper,
  DollarSign,
  KeyRound,
  Heart,
  LayoutDashboard
} from 'lucide-react';
import { Department } from '../types';

interface SubNavItem {
  id: string;
  label: string;
  badge?: string | number | null;
}

interface NavItem {
  id: Department;
  label: string;
  icon: React.ElementType;
  badge?: string | number | null;
  desc?: string;
  subTree?: SubNavItem[];
}

interface SidebarProps {
  activeTab: Department;
  setActiveTab: (tab: Department) => void;
  activeSubTab?: string;
  setActiveSubTab?: (subTab: string) => void;
  unassignedEmailsCount: number;
  pendingSupplierCount: number;
  isEmergencyStopped?: boolean;
}

export function Sidebar({
  activeTab,
  setActiveTab,
  activeSubTab = 'overview',
  setActiveSubTab,
  unassignedEmailsCount,
  pendingSupplierCount,
  isEmergencyStopped = false,
}: SidebarProps) {
  // State for expanded parent accordion menus (collapsible sub-trees)
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    command_center: true,
    my_life: true,
    finance: true,
    architecture: true,
  });

  // Automatically expand active menu on activeTab change
  useEffect(() => {
    if (activeTab) {
      setExpandedMenus((prev) => ({
        ...prev,
        [activeTab]: true,
      }));
    }
  }, [activeTab]);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleParentClick = (item: NavItem) => {
    setActiveTab(item.id);
    setExpandedMenus((prev) => ({
      ...prev,
      [item.id]: true,
    }));
    // Default to first sub-item if available and not already set
    if (item.subTree && item.subTree.length > 0 && setActiveSubTab) {
      setActiveSubTab(item.subTree[0].id);
    }
  };

  const handleSubClick = (parentId: Department, subId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveTab(parentId);
    if (setActiveSubTab) {
      setActiveSubTab(subId);
    }
  };

  const mainNavItems: NavItem[] = [
    {
      id: 'command_center' as Department,
      label: 'COMMAND CENTER',
      icon: LayoutDashboard,
      badge: 'Connected OS',
      desc: 'Life, Business & Project System',
      subTree: [
        { id: 'overview', label: 'Dashboard Overview' },
        { id: 'my_day', label: 'My Day (Action Plan)' },
        { id: 'my_work', label: 'My Work (Initiatives)' },
        { id: 'workspaces', label: 'Workspaces' },
        { id: 'departments', label: 'Departments' },
        { id: 'projects', label: 'Projects' },
        { id: 'tasks', label: 'Universal Tasks' },
        { id: 'finance', label: 'Connected Finance' },
        { id: 'goals', label: 'Goals & Results' },
        { id: 'people', label: 'People Matrix' },
        { id: 'graph', label: 'Connection Graph' },
        { id: 'search', label: 'Universal Search' },
      ],
    },
    {
      id: 'my_life' as Department,
      label: 'My Life (Life OS)',
      icon: Heart,
      badge: 'Family & Life OS',
      desc: 'People, Tasks, Shared Finance & Events',
      subTree: [
        { id: 'overview', label: 'Life Command' },
        { id: 'people', label: 'Family & People' },
        { id: 'tree', label: 'Family Tree' },
        { id: 'tasks', label: 'Tasks & Duties' },
        { id: 'shared_finance', label: 'Shared Finance' },
        { id: 'insurance', label: 'Insurance Vault' },
        { id: 'documents', label: 'Digital Documents' },
        { id: 'important_dates', label: 'Important Dates' },
        { id: 'events', label: 'Life Milestones' },
        { id: 'assets', label: 'Real Estate & Assets' },
        { id: 'graph_search', label: 'Graph & Search' },
      ],
    },
    {
      id: 'finance' as Department,
      label: 'Finance Management',
      icon: DollarSign,
      badge: 'MySQL REST',
      desc: 'Entries, Analytics & Reports',
      subTree: [
        { id: 'entry', label: 'Transactions & Ledger' },
        { id: 'analytics', label: 'Analytics & Trends' },
        { id: 'breakdown', label: 'Category Breakdown' },
        { id: 'comparison', label: 'Period Comparison' },
        { id: 'export', label: 'Export & Statement' },
      ],
    },
    {
      id: 'agent_approvals' as Department,
      label: 'Agent Approvals & Review',
      icon: UserCheck,
      badge: 'Review 1-by-1',
      desc: 'Approve & Trigger Single Agents',
    },
    {
      id: 'credentials_vault' as Department,
      label: 'Credentials & Pass Hints Vault',
      icon: KeyRound,
      badge: '16 Accounts',
      desc: 'Account Hints & Recovery DB',
    },
    {
      id: 'analytics' as Department,
      label: 'Executive Command Center',
      icon: BarChart3,
      badge: null,
      desc: 'KPIs, ROI & Business Ops',
    },
    {
      id: 'db_diagnostics' as Department,
      label: 'Database Status & Storage',
      icon: Database,
      badge: 'MySQL Live',
      desc: 'Database Health & Universal Storage',
    },
    {
      id: 'sheets_db' as Department,
      label: 'Google Sheets & Dept Data',
      icon: FileSpreadsheet,
      badge: 'Live Data',
      desc: 'Sheet Importer & Data Rows',
    },
  ];

  const projectNavItems: NavItem[] = [
    {
      id: 'proj_ai_earning' as Department,
      label: 'AI Earining Ltd',
      icon: Bot,
      badge: 'Sheet Project',
      desc: 'Channel: AI Earining Ltd • AI & ChatGPT',
      subTree: [
        { id: 'topics', label: 'Topics & Circulars' },
        { id: 'script', label: 'AI Script Generator' },
        { id: 'agents', label: 'Assigned AI Agents' },
        { id: 'social', label: 'Social Posts' },
      ],
    },
    {
      id: 'proj_sonali_insurance' as Department,
      label: 'Sonali Insurance',
      icon: Shield,
      badge: 'Sheet Project',
      desc: 'Channel: Pesha dari • Insurance Guide',
      subTree: [
        { id: 'topics', label: 'Topics & Circulars' },
        { id: 'script', label: 'AI Script Generator' },
        { id: 'agents', label: 'Assigned AI Agents' },
        { id: 'social', label: 'Social Posts' },
      ],
    },
    {
      id: 'proj_product_review' as Department,
      label: 'Product Review',
      icon: Smartphone,
      badge: 'Sheet Project',
      desc: 'Channel: Pesha dari • Appliance Reviews',
      subTree: [
        { id: 'topics', label: 'Topics & Circulars' },
        { id: 'script', label: 'AI Script Generator' },
        { id: 'agents', label: 'Assigned AI Agents' },
        { id: 'social', label: 'Social Posts' },
      ],
    },
    {
      id: 'proj_drpshop' as Department,
      label: 'DRPSHOP',
      icon: ShoppingBag,
      badge: 'Sheet Project',
      desc: 'Channel: Hiden • Domain & Brand Setup',
      subTree: [
        { id: 'topics', label: 'Topics & Circulars' },
        { id: 'script', label: 'AI Script Generator' },
        { id: 'agents', label: 'Assigned AI Agents' },
        { id: 'social', label: 'Social Posts' },
      ],
    },
    {
      id: 'proj_job_news' as Department,
      label: 'Job News',
      icon: Newspaper,
      badge: 'Sheet Project',
      desc: 'Channel: Job News • Circulars & Updates',
      subTree: [
        { id: 'topics', label: 'Topics & Circulars' },
        { id: 'script', label: 'AI Script Generator' },
        { id: 'agents', label: 'Assigned AI Agents' },
        { id: 'social', label: 'Social Posts' },
      ],
    },
  ];

  const systemNavItems: NavItem[] = [
    {
      id: 'architecture' as Department,
      label: 'System Architecture & Hierarchy',
      icon: Layers,
      badge: '14 Agents',
      desc: 'Event Bus, Workers & Architecture',
      subTree: [
        { id: 'hierarchy', label: 'Hierarchy Diagram' },
        { id: 'queues', label: 'Event Bus & BullMQ Workers' },
        { id: 'data', label: 'Data Platform & Storage' },
      ],
    },
    {
      id: 'suppliers' as Department,
      label: 'Supplier CRM & Auto-Forms',
      icon: Building2,
      badge: pendingSupplierCount > 0 ? `${pendingSupplierCount} Pending` : null,
      desc: 'Reseller Permits & B2B Portals',
    },
    {
      id: 'emails' as Department,
      label: 'Smart Email Command',
      icon: Mail,
      badge: unassignedEmailsCount > 0 ? `${unassignedEmailsCount} New` : null,
      desc: 'B2B Triage & AI Draft Replies',
    },
    {
      id: 'catalog' as Department,
      label: 'Product Catalog & AI Cleaner',
      icon: Package,
      badge: 'CSV AI',
      desc: 'Bulk Listing Generator',
    },
    {
      id: 'inventory' as Department,
      label: 'Inventory & Price Sync',
      icon: RefreshCw,
      badge: '12k SKUs',
      desc: 'MAP Compliance & Margin Rules',
    },
    {
      id: 'social' as Department,
      label: '12-Account Social Studio',
      icon: Share2,
      badge: '3 Brands',
      desc: 'FB, IG, TikTok & YouTube',
    },
    {
      id: 'seo' as Department,
      label: 'Programmatic SEO Engine',
      icon: Search,
      badge: 'Articles',
      desc: 'Auto Blogs & Meta Optimizer',
    },
    {
      id: 'workflows' as Department,
      label: 'n8n & Browser Automation',
      icon: Workflow,
      badge: 'Playwright',
      desc: 'Node Pipelines & Scripts',
    },
    {
      id: 'tech_ops' as Department,
      label: 'Tech Ops & Bug Fixer',
      icon: Terminal,
      badge: 'Health 100%',
      desc: 'GraphQL, Express & Code Health',
    },
  ];

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1">
      <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
        {title}
      </div>
      {items.map((item) => {
        const Icon = item.icon;
        const isActiveParent = activeTab === item.id;
        const isExpanded = !!expandedMenus[item.id];
        const hasSubTree = item.subTree && item.subTree.length > 0;

        return (
          <div key={item.id} className="space-y-0.5">
            {/* Main Menu Button */}
            <div
              id={`nav-${item.id}`}
              onClick={() => handleParentClick(item)}
              className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                isActiveParent
                  ? 'bg-indigo-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-semibold'
              }`}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActiveParent ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                />
                <div className="truncate">
                  <p className="text-xs leading-tight truncate">{item.label}</p>
                  {item.desc && (
                    <p
                      className={`text-[10px] truncate font-normal ${
                        isActiveParent ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-1 shrink-0 ml-1.5">
                {item.badge && (
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActiveParent
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {hasSubTree ? (
                  <button
                    type="button"
                    onClick={(e) => toggleExpand(item.id, e)}
                    className={`p-1 rounded-md transition hover:bg-white/20 cursor-pointer ${
                      isActiveParent ? 'text-white' : 'text-slate-400 hover:text-slate-700'
                    }`}
                    title={isExpanded ? 'Collapse sub-menu' : 'Expand sub-menu'}
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                ) : (
                  <ChevronRight
                    className={`w-3.5 h-3.5 ${
                      isActiveParent ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                )}
              </div>
            </div>

            {/* Collapsible Sub-Tree Navigation */}
            {hasSubTree && isExpanded && (
              <div className="ml-4 pl-3.5 border-l-2 border-indigo-200/80 space-y-1 py-1 my-0.5">
                {item.subTree!.map((sub) => {
                  const isSubActive = isActiveParent && activeSubTab === sub.id;

                  return (
                    <button
                      key={sub.id}
                      onClick={(e) => handleSubClick(item.id, sub.id, e)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between cursor-pointer ${
                        isSubActive
                          ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200/80'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isSubActive ? 'bg-indigo-600' : 'bg-slate-300'
                          }`}
                        ></span>
                        <span className="truncate">{sub.label}</span>
                      </div>
                      {sub.badge && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded-full">
                          {sub.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <aside
      id="sidebar-nav"
      className="w-full md:w-72 bg-white border-r border-slate-200 flex flex-col shrink-0"
    >
      <div className="p-3.5 border-b border-slate-200">
        <div
          className={`rounded-xl p-3 border flex items-center justify-between ${
            isEmergencyStopped
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                isEmergencyStopped ? 'bg-red-600' : 'bg-emerald-500 animate-ping'
              }`}
            ></div>
            <div>
              <p className="text-xs font-semibold text-slate-800">
                {isEmergencyStopped ? 'SYSTEM HALTED' : 'AI Agents Network'}
              </p>
              <p className="text-[11px] text-slate-500">
                {isEmergencyStopped ? '0/14 Active (Paused)' : '14 Multi-Layer Agents Online'}
              </p>
            </div>
          </div>
          {isEmergencyStopped ? (
            <OctagonX className="w-4 h-4 text-red-600 animate-pulse" />
          ) : (
            <Zap className="w-4 h-4 text-amber-500" />
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        {renderNavGroup('Core Command', mainNavItems)}
        {renderNavGroup('📁 Google Sheet Projects', projectNavItems)}
        {renderNavGroup('System Modules', systemNavItems)}
      </nav>

      {/* System Warning Footer */}
      <div className="p-3 border-t border-slate-200 bg-slate-50/80">
        <div className="flex items-center space-x-2 text-slate-500 text-[11px]">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>USA Business Hours Active (EST/PST)</span>
        </div>
      </div>
    </aside>
  );
}
