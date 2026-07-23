import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  Layers,
  FolderKanban,
  CheckCircle2,
  DollarSign,
  Target,
  Users,
  Search,
  Network,
  Clock,
  Briefcase
} from 'lucide-react';
import { useCommandCenterStore } from './useCommandCenterStore';
import { GlobalWorkspaceSwitcher } from './GlobalWorkspaceSwitcher';
import { CommandCenterHome } from './CommandCenterHome';
import { WorkspaceManager } from './WorkspaceManager';
import { DepartmentManager } from './DepartmentManager';
import { ProjectManager } from './ProjectManager';
import { UniversalTaskManager } from './UniversalTaskManager';
import { MyDayView } from './MyDayView';
import { MyWorkView } from './MyWorkView';
import { FinanceConnectionView } from './FinanceConnectionView';
import { PeopleConnectionView } from './PeopleConnectionView';
import { GoalsResultsManager } from './GoalsResultsManager';
import { UniversalGlobalSearch } from './UniversalGlobalSearch';
import { ConnectionGraphView } from './ConnectionGraphView';
import { UniversalConnectModal } from './UniversalConnectModal';

interface CommandCenterPageProps {
  activeSubTab?: string;
  onSubTabChange?: (tab: string) => void;
}

export function CommandCenterPage({ activeSubTab: externalSubTab, onSubTabChange }: CommandCenterPageProps = {}) {
  const store = useCommandCenterStore();
  const [internalTab, setInternalTab] = useState<string>('overview');
  const activeTab = externalSubTab || internalTab;

  const handleTabChange = (tab: string) => {
    setInternalTab(tab);
    if (onSubTabChange) onSubTabChange(tab);
  };

  // Modal State for Universal Connection (+ Connect)
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const [connectSourceType, setConnectSourceType] = useState<string>('workspace');
  const [connectSourceId, setConnectSourceId] = useState<string>('');

  const handleOpenConnectModal = (type: string, id: string) => {
    setConnectSourceType(type);
    setConnectSourceId(id);
    setConnectModalOpen(true);
  };

  const handleQuickAction = (type: string) => {
    if (type === 'task') handleTabChange('tasks');
    else if (type === 'finance') handleTabChange('finance');
    else if (type === 'project') handleTabChange('projects');
    else if (type === 'person') handleTabChange('people');
    else handleTabChange('my_day');
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-2 sm:p-3 overflow-y-auto font-sans text-slate-900 my-auto">
      {/* Top Global Workspace & Context Switcher */}
      <GlobalWorkspaceSwitcher
        workspaces={store.workspaces}
        selectedWorkspaceId={store.selectedWorkspaceId}
        onSelectWorkspace={store.setSelectedWorkspaceId}
        onOpenAddModal={() => handleTabChange('workspaces')}
        onResetSeedData={store.resetAllSeedData}
      />

      {/* Primary Tabbed Navigation Bar (High-Density V2 Preset: compact text-[10px], gap-1, p-1) */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-1 flex items-center gap-1 overflow-x-auto shadow-xs mb-3 text-[10px]">
        <button
          onClick={() => handleTabChange('overview')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => handleTabChange('my_day')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'my_day'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>My Day</span>
        </button>

        <button
          onClick={() => handleTabChange('my_work')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'my_work'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>My Work</span>
        </button>

        <button
          onClick={() => handleTabChange('workspaces')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'workspaces'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Workspaces ({store.workspaces.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('departments')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'departments'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Departments</span>
        </button>

        <button
          onClick={() => handleTabChange('projects')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'projects'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <FolderKanban className="w-3.5 h-3.5" />
          <span>Projects ({store.projects.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('tasks')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'tasks'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Tasks ({store.tasks.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('finance')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'finance'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span>Finance</span>
        </button>

        <button
          onClick={() => handleTabChange('goals')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'goals'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          <span>Goals ({store.goals.length})</span>
        </button>

        <button
          onClick={() => handleTabChange('people')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'people'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>People</span>
        </button>

        <button
          onClick={() => handleTabChange('graph')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'graph'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>Graph</span>
        </button>

        <button
          onClick={() => handleTabChange('search')}
          className={`px-2.5 py-1 rounded font-bold transition flex items-center gap-1 shrink-0 ${
            activeTab === 'search'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Search</span>
        </button>
      </div>

      {/* Main Content Workspace Panes */}
      <div className="min-h-[450px]">
        {activeTab === 'overview' && (
          <CommandCenterHome
            workspaces={store.workspaces}
            departments={store.departments}
            projects={store.projects}
            tasks={store.tasks}
            financeEntries={store.financeEntries}
            goals={store.goals}
            onSelectWorkspace={store.setSelectedWorkspaceId}
            onNavigateTab={handleTabChange}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'my_day' && (
          <MyDayView
            tasks={store.tasks}
            workspaces={store.workspaces}
            onUpdateTaskStatus={store.updateTaskStatus}
            onOpenQuickAction={handleQuickAction}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'my_work' && (
          <MyWorkView
            tasks={store.tasks}
            workspaces={store.workspaces}
            projects={store.projects}
            departments={store.departments}
            onUpdateTaskStatus={store.updateTaskStatus}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'workspaces' && (
          <WorkspaceManager
            workspaces={store.workspaces}
            onAddWorkspace={store.addWorkspace}
            onUpdateWorkspace={store.updateWorkspace}
            onDeleteWorkspace={store.deleteWorkspace}
            onSelectWorkspace={(id) => {
              store.setSelectedWorkspaceId(id);
              handleTabChange('overview');
            }}
          />
        )}

        {activeTab === 'departments' && (
          <DepartmentManager
            departments={store.departments}
            workspaces={store.workspaces}
            projects={store.projects}
            selectedWorkspaceId={store.selectedWorkspaceId}
            onAddDepartment={store.addDepartment}
            onDeleteDepartment={store.deleteDepartment}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectManager
            projects={store.projects}
            workspaces={store.workspaces}
            departments={store.departments}
            selectedWorkspaceId={store.selectedWorkspaceId}
            onAddProject={store.addProject}
            onUpdateProject={store.updateProject}
            onDeleteProject={store.deleteProject}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'tasks' && (
          <UniversalTaskManager
            tasks={store.tasks}
            workspaces={store.workspaces}
            departments={store.departments}
            projects={store.projects}
            selectedWorkspaceId={store.selectedWorkspaceId}
            onAddTask={store.addTask}
            onUpdateTaskStatus={store.updateTaskStatus}
            onDeleteTask={store.deleteTask}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'finance' && (
          <FinanceConnectionView
            financeEntries={store.financeEntries}
            workspaces={store.workspaces}
            departments={store.departments}
            projects={store.projects}
            selectedWorkspaceId={store.selectedWorkspaceId}
            onAddFinanceEntry={store.addFinanceEntry}
            onDeleteFinanceEntry={store.deleteFinanceEntry}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'goals' && (
          <GoalsResultsManager
            goals={store.goals}
            workspaces={store.workspaces}
            projects={store.projects}
            selectedWorkspaceId={store.selectedWorkspaceId}
            onAddGoal={store.addGoal}
            onDeleteGoal={store.deleteGoal}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'people' && (
          <PeopleConnectionView
            workspaces={store.workspaces}
            tasks={store.tasks}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'graph' && (
          <ConnectionGraphView
            workspaces={store.workspaces}
            departments={store.departments}
            projects={store.projects}
            tasks={store.tasks}
            financeEntries={store.financeEntries}
            goals={store.goals}
            onSelectWorkspace={store.setSelectedWorkspaceId}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}

        {activeTab === 'search' && (
          <UniversalGlobalSearch
            workspaces={store.workspaces}
            departments={store.departments}
            projects={store.projects}
            tasks={store.tasks}
            financeEntries={store.financeEntries}
            goals={store.goals}
            onOpenConnectModal={handleOpenConnectModal}
          />
        )}
      </div>

      {/* Universal Connection Engine (+ Connect) Modal */}
      <UniversalConnectModal
        isOpen={connectModalOpen}
        sourceType={connectSourceType}
        sourceId={connectSourceId}
        workspaces={store.workspaces}
        departments={store.departments}
        projects={store.projects}
        tasks={store.tasks}
        financeEntries={store.financeEntries}
        goals={store.goals}
        onClose={() => setConnectModalOpen(false)}
        onAddLink={store.addConnectionLink}
      />
    </div>
  );
}
