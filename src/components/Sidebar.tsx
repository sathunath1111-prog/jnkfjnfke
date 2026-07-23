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
  ChevronLeft,
  ShieldAlert,
  Layers,
  OctagonX,
  FileSpreadsheet,
  UserCheck,
  Database,
  DollarSign,
  KeyRound,
  Heart,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  PanelLeft,
  ShoppingBag,
  Sparkles,
  Briefcase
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
  // Collapse state persisted in localStorage
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sidebar_collapsed', String(next));
      } catch {
        // fallback
      }
      return next;
    });
  };

  // Collapsible sub-menu state
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    command_center: true,
    my_life: true,
    finance: true,
    sheets_db: false,
    architecture: false,
  });

  // Auto-expand active parent item on tab change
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

    if (item.subTree && item.subTree.length > 0 && setActiveSubTab) {
      // Check if current activeSubTab is in this item's subtree
      const exists = item.subTree.some((sub) => sub.id === activeSubTab);
      if (!exists) {
        setActiveSubTab(item.subTree[0].id);
      }
    }
  };

  const handleSubClick = (parentId: Department, subId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveTab(parentId);
    if (setActiveSubTab) {
      setActiveSubTab(subId);
    }
  };

  const primaryNavItems: NavItem[] = [
    {
      id: 'command_center',
      label: 'Overall Dashboard',
      icon: LayoutDashboard,
      badge: 'Connected OS',
      desc: 'Life, Workspaces & Master Tasks',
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
      id: 'proj_hardicart',
      label: 'Hardicart Project',
      icon: ShoppingBag,
      badge: 'eCommerce',
      desc: 'Store Ops, Orders & Catalog Feed',
    },
    {
      id: 'proj_ai_earning',
      label: 'AI Earning LTD Project',
      icon: Sparkles,
      badge: 'AI Business',
      desc: 'Automation & Client Acquisition',
    },
    {
      id: 'proj_peshadari',
      label: 'Peshadari Project',
      icon: Briefcase,
      badge: 'Media',
      desc: 'Professional Career & Media Content',
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: DollarSign,
      badge: 'MySQL Live',
      desc: 'Transactions, Breakdown & Analytics',
      subTree: [
        { id: 'entry', label: 'Transactions & Ledger' },
        { id: 'analytics', label: 'Analytics & Trends' },
        { id: 'breakdown', label: 'Category Breakdown' },
        { id: 'comparison', label: 'Period Comparison' },
        { id: 'export', label: 'Export & Statement' },
      ],
    },
    {
      id: 'my_life',
      label: 'Family',
      icon: Heart,
      badge: 'Family OS',
      desc: 'People, Tasks, Insurance & Assets',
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
  ];

  const businessNavItems: NavItem[] = [
    {
      id: 'rc_supplier_list',
      label: 'RC Supplier List',
      icon: FileSpreadsheet,
      badge: '412 Verified',
      desc: 'Thunderbird Mail Supplier Database',
      subTree: [
        { id: 'all_contacts', label: 'All Unique Contacts (412)' },
        { id: 'clean_suppliers', label: 'Clean Supplier List (23)' },
        { id: 'usa_suppliers', label: 'Likely USA Suppliers (244)' },
        { id: 'wholesalers', label: 'Wholesalers & Distributors' },
        { id: 'fabric_suppliers', label: 'Fabric & Textile Suppliers' },
        { id: 'real_brands', label: 'Real Brand Contacts (260)' },
      ],
    },
    {
      id: 'sheets_db',
      label: 'Google Sheet Projects',
      icon: FileSpreadsheet,
      badge: '5 Channels',
      desc: 'Unified Hub for AI Earning, DRPSHOP & More',
      subTree: [
        { id: 'all', label: 'All Projects Overview' },
        { id: 'proj_ai_earning', label: 'AI Earning Ltd' },
        { id: 'proj_sonali_insurance', label: 'Sonali Insurance' },
        { id: 'proj_product_review', label: 'Product Review' },
        { id: 'proj_drpshop', label: 'DRPSHOP' },
        { id: 'proj_job_news', label: 'Job News' },
      ],
    },
    {
      id: 'suppliers',
      label: 'Supplier CRM',
      icon: Building2,
      badge: pendingSupplierCount > 0 ? `${pendingSupplierCount} Pending` : null,
      desc: 'B2B Portals & Reseller Permits',
    },
    {
      id: 'emails',
      label: 'Smart Email Command',
      icon: Mail,
      badge: unassignedEmailsCount > 0 ? `${unassignedEmailsCount} New` : null,
      desc: 'B2B Triage & AI Draft Replies',
    },
    {
      id: 'catalog',
      label: 'Product Catalog Studio',
      icon: Package,
      badge: 'CSV AI',
      desc: 'Bulk AI Listing Generator',
    },
    {
      id: 'inventory',
      label: 'Inventory Sync Engine',
      icon: RefreshCw,
      badge: '12k SKUs',
      desc: 'MAP Compliance & Margin Rules',
    },
  ];

  const growthNavItems: NavItem[] = [
    {
      id: 'social',
      label: '12-Account Social Studio',
      icon: Share2,
      badge: '3 Brands',
      desc: 'FB, IG, TikTok & YouTube',
    },
    {
      id: 'seo',
      label: 'Programmatic SEO Engine',
      icon: Search,
      badge: 'Auto Blogs',
      desc: 'Auto Blogs & Meta Optimizer',
    },
    {
      id: 'workflows',
      label: 'n8n & Browser Automation',
      icon: Workflow,
      badge: 'Playwright',
      desc: 'Node Pipelines & Web Scripts',
    },
    {
      id: 'tech_ops',
      label: 'Tech Ops & Bug Fixer',
      icon: Terminal,
      badge: '100% Health',
      desc: 'GraphQL, Express & Code Health',
    },
    {
      id: 'analytics',
      label: 'Executive Analytics',
      icon: BarChart3,
      badge: 'C-Suite',
      desc: 'KPIs, ROI & Business Intelligence',
    },
    {
      id: 'architecture',
      label: 'System Architecture',
      icon: Layers,
      badge: '14 Agents',
      desc: 'Event Bus, Workers & AI Network',
      subTree: [
        { id: 'hierarchy', label: 'Hierarchy Diagram' },
        { id: 'queues', label: 'Event Bus & BullMQ' },
        { id: 'data', label: 'Data Platform & Storage' },
      ],
    },
  ];

  const vaultNavItems: NavItem[] = [
    {
      id: 'agent_approvals',
      label: 'Agent Review & Approvals',
      icon: UserCheck,
      badge: 'Human-in-Loop',
      desc: 'Review & Approve Single Agents',
    },
    {
      id: 'credentials_vault',
      label: 'Credentials & Pass Hints',
      icon: KeyRound,
      badge: '16 Accounts',
      desc: 'Account Hints & Recovery DB',
    },
    {
      id: 'db_diagnostics',
      label: 'Database & Storage Status',
      icon: Database,
      badge: 'MySQL Live',
      desc: 'Database Health & Storage Status',
    },
  ];

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1">
      {isCollapsed ? (
        <div className="py-2 flex items-center justify-center">
          <div className="w-8 border-t border-slate-200" title={title} />
        </div>
      ) : (
        <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
          {title}
        </div>
      )}

      {items.map((item) => {
        const Icon = item.icon;
        const isActiveParent = activeTab === item.id;
        const isExpanded = !!expandedMenus[item.id];
        const hasSubTree = item.subTree && item.subTree.length > 0;

        if (isCollapsed) {
          // Collapsed Icon-Only View with Tooltip
          return (
            <div key={item.id} className="relative group">
              <button
                id={`nav-${item.id}`}
                onClick={() => handleParentClick(item)}
                className={`w-full flex items-center justify-center p-2.5 rounded-xl transition-all cursor-pointer relative ${
                  isActiveParent
                    ? 'bg-indigo-600 text-white shadow-xs font-bold ring-2 ring-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.badge && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 ring-2 ring-white rounded-full" />
                )}
              </button>

              {/* Hover Tooltip Popover */}
              <div className="absolute left-full top-0 ml-2 px-3 py-2 bg-slate-900 text-white rounded-xl shadow-2xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50 min-w-[180px]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-white">{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 bg-indigo-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.desc && <p className="text-[10px] text-slate-300 mb-2">{item.desc}</p>}

                {hasSubTree && (
                  <div className="pt-1.5 border-t border-slate-700/60 space-y-1">
                    {item.subTree!.map((sub) => {
                      const isSubActive = isActiveParent && activeSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={(e) => handleSubClick(item.id, sub.id, e)}
                          className={`w-full text-left px-2 py-1 rounded text-[10px] transition flex items-center justify-between cursor-pointer ${
                            isSubActive
                              ? 'bg-indigo-600 text-white font-bold'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{sub.label}</span>
                          {sub.badge && <span className="text-[8px] opacity-80">{sub.badge}</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        }

        // Expanded View
        return (
          <div key={item.id} className="space-y-0.5">
            {/* Main Category Header Button */}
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

            {/* Sub-Menu Nested Tree */}
            {hasSubTree && isExpanded && (
              <div className="ml-4 pl-3 border-l-2 border-indigo-200/80 space-y-1 py-1 my-0.5">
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
                        />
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
      className={`bg-white border-r border-slate-200 flex flex-col shrink-0 transition-all duration-300 ease-in-out md:sticky md:top-[42px] md:h-[calc(100vh-42px)] md:overflow-hidden ${
        isCollapsed ? 'w-full md:w-16' : 'w-full md:w-64'
      }`}
    >
      {/* System Operational Header with Collapse Toggle */}
      <div className="p-1.5 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between gap-1.5">
        {!isCollapsed && (
          <div
            className={`flex-1 rounded-lg p-1.5 border flex items-center justify-between ${
              isEmergencyStopped
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-white border-slate-200 shadow-2xs'
            }`}
          >
            <div className="flex items-center space-x-1.5 truncate">
              <div
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isEmergencyStopped ? 'bg-red-600' : 'bg-emerald-500 animate-ping'
                }`}
              ></div>
              <div className="truncate">
                <p className="text-[11px] font-bold text-slate-800 truncate leading-tight">
                  {isEmergencyStopped ? 'SYSTEM HALTED' : 'AI Agent Network'}
                </p>
                <p className="text-[9px] text-slate-500 truncate leading-tight">
                  {isEmergencyStopped ? '0/14 Active' : '14 Multi-Layer Agents'}
                </p>
              </div>
            </div>
            {isEmergencyStopped ? (
              <OctagonX className="w-3.5 h-3.5 text-red-600 animate-pulse shrink-0" />
            ) : (
              <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            )}
          </div>
        )}

        {/* Dedicated Collapse Icon Toggle Button */}
        <button
          onClick={toggleCollapse}
          className={`p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200 transition shadow-2xs cursor-pointer flex items-center justify-center shrink-0 ${
            isCollapsed ? 'w-full py-1.5 bg-indigo-50/60 border-indigo-200 text-indigo-700' : ''
          }`}
          title={isCollapsed ? 'Expand Admin Sidebar' : 'Collapse Admin Sidebar'}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4 text-indigo-600" />
          ) : (
            <PanelLeftClose className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Primary Navigation Hub */}
      <nav className="flex-1 overflow-y-auto p-1.5 space-y-2">
        {renderNavGroup('Primary Operations', primaryNavItems)}
        {renderNavGroup('Business Operations', businessNavItems)}
        {renderNavGroup('Growth & Tech Ops', growthNavItems)}
        {renderNavGroup('Vaults & Storage', vaultNavItems)}
      </nav>

      {/* System Warning Footer */}
      <div className="p-1.5 border-t border-slate-200 bg-slate-50/80">
        {isCollapsed ? (
          <div className="flex justify-center" title="USA Business Hours Active (EST/PST)">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
          </div>
        ) : (
          <div className="flex items-center space-x-1.5 text-slate-500 text-[10px]">
            <ShieldAlert className="w-3 h-3 text-amber-500 shrink-0" />
            <span>USA Business Hours Active</span>
          </div>
        )}
      </div>
    </aside>
  );
}
