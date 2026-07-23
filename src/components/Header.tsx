import { useState, useEffect } from 'react';
import { Bot, ShieldCheck, Zap, RefreshCw, Layers, OctagonX, Play } from 'lucide-react';
import { Brand } from '../types';

interface HeaderProps {
  brands: Brand[];
  activeBrandId: string;
  setActiveBrandId: (id: string) => void;
  activeAgentsCount: number;
  totalAgentsCount: number;
  onTriggerAllAgents: () => void;
  isEmergencyStopped?: boolean;
  onToggleStopAllTasks?: () => void;
}

export function Header({
  brands,
  activeBrandId,
  setActiveBrandId,
  activeAgentsCount,
  totalAgentsCount,
  onTriggerAllAgents,
  isEmergencyStopped = false,
  onToggleStopAllTasks,
}: HeaderProps) {
  const [time, setTime] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/New_York',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }) + ' EST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSyncClick = () => {
    if (isEmergencyStopped) return;
    setIsSyncing(true);
    onTriggerAllAgents();
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <header id="header-bar" className="bg-white border-b border-slate-200 text-slate-900 sticky top-0 z-40 shadow-sm">
      {/* Emergency Stop Active Warning Banner */}
      {isEmergencyStopped && (
        <div className="bg-red-600 text-white text-xs font-bold px-4 py-2 flex items-center justify-between border-b border-red-700 animate-pulse">
          <div className="flex items-center space-x-2">
            <OctagonX className="w-4 h-4 shrink-0" />
            <span>🚨 EMERGENCY STOP ACTIVE: All background processes, worker threads, n8n workflows, and Playwright tasks are HALTED.</span>
          </div>
          <button
            onClick={onToggleStopAllTasks}
            className="bg-white text-red-700 hover:bg-red-50 text-xs font-extrabold px-3 py-1 rounded-lg transition shadow-xs flex items-center space-x-1 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-red-700" />
            <span>RESUME TASKS</span>
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-1.5 py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
        {/* Left: Brand Identity & Status */}
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg shadow-2xs flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="font-black text-base tracking-tight text-slate-900">
                IDSOFT
              </h1>
              <span className={`text-[10px] font-mono font-bold border px-1.5 py-0.2 rounded-full flex items-center gap-1 ${
                isEmergencyStopped
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isEmergencyStopped ? 'bg-red-600' : 'bg-emerald-500 animate-ping'}`}></span>
                {isEmergencyStopped ? 'HALTED' : 'v5.0 Enterprise'}
              </span>
            </div>
            <p className="text-[9px] text-indigo-700 font-extrabold tracking-wide uppercase">AI BUSINESS MANAGER</p>
          </div>
        </div>

        {/* Center: Brand Switcher & Ticker */}
        <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5">
          <Layers className="w-3.5 h-3.5 text-purple-600" />
          <span className="text-[11px] text-slate-500 font-medium">Brand:</span>
          <select
            id="brand-selector"
            value={activeBrandId}
            onChange={(e) => setActiveBrandId(e.target.value)}
            className="bg-white text-slate-800 text-[11px] font-medium rounded-md px-1.5 py-0.5 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer shadow-2xs"
          >
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.logo} {brand.name}
              </option>
            ))}
          </select>
          <div className="h-3.5 w-px bg-slate-200 mx-0.5"></div>
          <div className="hidden lg:flex items-center text-[11px] text-slate-600 gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>MAP Compliant</span>
          </div>
        </div>

        {/* Right: Agent Status, Emergency Stop Button & Quick Actions */}
        <div className="flex items-center space-x-1.5">
          <div className="hidden sm:flex items-center space-x-1.5 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-lg">
            <Bot className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[11px] font-medium text-slate-700">
              Agents: <strong className={isEmergencyStopped ? 'text-red-600' : 'text-emerald-700'}>{isEmergencyStopped ? 0 : activeAgentsCount}</strong> / {totalAgentsCount}
            </span>
          </div>

          <div className="hidden md:block font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
            {time}
          </div>

          {/* STOP ALL BACKGROUND TASKS / RESUME BUTTON */}
          <button
            id="stop-all-tasks-btn"
            onClick={onToggleStopAllTasks}
            title={isEmergencyStopped ? "Resume all agent tasks" : "Stop all background agent tasks & worker processes"}
            className={`text-[11px] font-bold px-2 py-1 rounded-lg transition shadow-2xs flex items-center space-x-1 cursor-pointer ${
              isEmergencyStopped
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white border border-red-700 animate-pulse'
            }`}
          >
            {isEmergencyStopped ? (
              <>
                <Play className="w-3 h-3 fill-white" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <OctagonX className="w-3 h-3" />
                <span>Stop All</span>
              </>
            )}
          </button>

          <button
            id="sync-all-agents-btn"
            onClick={handleSyncClick}
            disabled={isSyncing || isEmergencyStopped}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg transition shadow-2xs flex items-center space-x-1 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Running...' : 'Run Workflows'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
