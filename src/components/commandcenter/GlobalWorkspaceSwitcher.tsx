import React, { useState } from 'react';
import {
  Building2,
  Plus,
  Layers,
  ChevronDown,
  Check,
  Filter,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { Workspace } from './commandCenterTypes';

interface GlobalWorkspaceSwitcherProps {
  workspaces: Workspace[];
  selectedWorkspaceId: string;
  onSelectWorkspace: (id: string) => void;
  onOpenAddModal: () => void;
  onResetSeedData: () => void;
}

export function GlobalWorkspaceSwitcher({
  workspaces,
  selectedWorkspaceId,
  onSelectWorkspace,
  onOpenAddModal,
  onResetSeedData
}: GlobalWorkspaceSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedWorkspace = workspaces.find((w) => w.id === selectedWorkspaceId);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2 mb-3 shadow-sm">
      {/* Active Workspace Selector Dropdown & Quick Tabs */}
      <div className="flex items-center gap-2 flex-wrap text-[11px]">
        <div className="flex items-center gap-1.5 text-indigo-400 font-semibold uppercase tracking-wider text-[10px] pr-2 border-r border-slate-800">
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span>Active Context:</span>
        </div>

        {/* Dropdown Button */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded border border-slate-700 transition font-medium text-[11px]"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: selectedWorkspace ? selectedWorkspace.color : '#6366f1' }}
            />
            <span className="font-semibold max-w-[160px] truncate">
              {selectedWorkspaceId === 'all'
                ? 'All Workspaces & Businesses'
                : selectedWorkspace?.name || 'Select Workspace'}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {isOpen && (
            <div className="absolute left-0 top-full mt-1 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 p-1 divide-y divide-slate-800">
              <div className="py-1">
                <button
                  onClick={() => {
                    onSelectWorkspace('all');
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded flex items-center justify-between text-[11px] ${
                    selectedWorkspaceId === 'all'
                      ? 'bg-indigo-950/80 text-indigo-300 font-bold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span>All Workspaces & Businesses</span>
                  </div>
                  {selectedWorkspaceId === 'all' && <Check className="w-3 h-3 text-indigo-400" />}
                </button>
              </div>

              <div className="py-1 max-h-60 overflow-y-auto">
                <div className="px-2 py-0.5 text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                  Businesses & Brands
                </div>
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => {
                      onSelectWorkspace(ws.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded flex items-center justify-between text-[11px] transition ${
                      selectedWorkspaceId === ws.id
                        ? 'bg-indigo-950/80 text-indigo-300 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: ws.color }}
                      />
                      <span className="truncate">{ws.name}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.2 bg-slate-800 text-slate-400 rounded shrink-0">
                      {ws.type}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAddModal();
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded flex items-center gap-2 text-[11px] text-indigo-400 hover:bg-indigo-950/50 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Create Workspace / Business</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Horizontal Pill Tabs for Top Workspaces */}
        <div className="hidden md:flex items-center gap-1 overflow-x-auto max-w-xl py-0.5">
          <button
            onClick={() => onSelectWorkspace('all')}
            className={`px-2 py-0.5 rounded text-[10px] font-medium transition ${
              selectedWorkspaceId === 'all'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All ({workspaces.length})
          </button>
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              onClick={() => onSelectWorkspace(ws.id)}
              className={`px-2 py-0.5 rounded text-[10px] font-medium transition flex items-center gap-1 whitespace-nowrap ${
                selectedWorkspaceId === ws.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ws.color }} />
              <span>{ws.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-medium text-[10px] shadow transition"
        >
          <Plus className="w-3 h-3" />
          <span>New Workspace</span>
        </button>
        <button
          onClick={onResetSeedData}
          title="Reset Seed Data"
          className="p-1 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded transition"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
