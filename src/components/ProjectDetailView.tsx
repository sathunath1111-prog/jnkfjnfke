import React, { useState } from 'react';
import {
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
  Share2,
  Database,
  Send,
  Building2,
  ExternalLink,
  Bot,
  Video,
  Layers,
  Check
} from 'lucide-react';
import { SheetDepartment, SheetTopic, AIAgent, SocialPost, Brand } from '../types';

interface ProjectDetailViewProps {
  projectId: string; // e.g. 'ai-earning-ltd' | 'sonali-insurance' | 'product-review' | 'drpshop' | 'job-news'
  departments: SheetDepartment[];
  agents: AIAgent[];
  brands: Brand[];
  posts: SocialPost[];
  onToggleTopicStatus: (deptId: string, topicId: string) => void;
  onRefreshSheetData: () => void;
}

export function ProjectDetailView({
  projectId,
  departments,
  agents,
  brands,
  posts,
  onToggleTopicStatus,
  onRefreshSheetData,
}: ProjectDetailViewProps) {
  const [topicPrompt, setTopicPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);

  // Map project ID to sheet department
  const currentDept = departments.find((d) => d.id === projectId) || departments[0];
  const projectBrand = brands.find((b) => b.id === projectId) || brands[0];
  const projectPosts = posts.filter((p) => p.brandId === projectId);
  const assignedAgents = agents.filter((a) => a.department === 'sheets_db' || a.department === 'social');

  // Generate Custom Script for this Project
  const handleGenerateProjectScript = async () => {
    setIsGenerating(true);
    setGeneratedScript(null);
    try {
      const res = await fetch('/api/ai/social-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName: currentDept?.name || 'Project',
          brandNiche: currentDept?.channel || 'eCommerce',
          platform: 'facebook',
          productContext: topicPrompt || 'Target Topic from Sheet',
          contentType: 'Video Script & Social Post',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedScript(`📌 TITLE: ${data.title}\n\n📝 CAPTION:\n${data.caption}\n\n🎬 VIDEO SCRIPT:\n${data.script}\n\n🏷️ HASHTAGS:\n${data.hashtags?.join(' ')}`);
      } else {
        setGeneratedScript('Draft generated locally.');
      }
    } catch (err) {
      console.error(err);
      setGeneratedScript('Generated topic draft script for ' + currentDept.name);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!currentDept) {
    return <div className="p-8 text-center text-slate-500">Project data loading...</div>;
  }

  const completedCount = currentDept.topics.filter((t) => t.isCompleted).length;
  const totalCount = currentDept.topics.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Project Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-3 bg-indigo-600/30 border border-indigo-500/40 rounded-2xl text-indigo-300 font-extrabold text-2xl shrink-0">
              {projectBrand?.logo || '📁'}
            </div>
            <div>
              <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
                <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-400" />
                <span>Google Sheet Project • Channel: {currentDept.channel}</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">{currentDept.name} Workspace</h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Dedicated project dashboard rendering real-time topics, scheduled content dates, social channels, assigned AI agents, and database storage records.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onRefreshSheetData}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-xs flex items-center space-x-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Pull Google Sheet</span>
            </button>
            <a
              href="https://docs.google.com/spreadsheets/d/1RCZOYIMNUcsdM7pSupeMt4v_NhOccIohjzuXzNg4BIU/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold px-3.5 py-2.5 rounded-xl transition flex items-center space-x-1.5"
            >
              <span>Sheet Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-300">Project Sheet Completion Status</span>
            <span className="text-emerald-400 font-mono font-bold">
              {completedCount} / {totalCount} Topics Done ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>Sheet Topics</span>
            <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{totalCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Rows in Google Sheet</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>Completed Status</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600">{completedCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">{totalCount - completedCount} pending</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>Social Accounts</span>
            <Share2 className="w-4 h-4 text-pink-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{projectBrand?.accounts?.length || 3}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">FB, YouTube, TikTok</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
            <span>Database Storage</span>
            <Database className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xs font-extrabold text-slate-900 font-mono mt-1">u240981709_aibusiness1</p>
          <p className="text-[11px] text-emerald-600 mt-0.5 font-medium">Ready for Sync</p>
        </div>
      </div>

      {/* Main Grid: Topics Table & Script AI Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Google Sheet Topics Table */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Google Sheet Topics & Schedule for {currentDept.name}
              </h3>
              <p className="text-xs text-slate-500">Live topics extracted from column data in Google Sheets</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Channel: {currentDept.channel}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3">Topic / Task Title</th>
                  <th className="py-2.5 px-3">Scheduled Date</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Toggle Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentDept.topics.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-3 font-semibold text-slate-900 max-w-sm leading-relaxed">
                      {t.topic}
                    </td>
                    <td className="py-3 px-3 font-mono font-medium text-slate-600">{t.scheduledDate}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          t.isCompleted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {t.isCompleted ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Completed</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            <span>Pending</span>
                          </>
                        )}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => onToggleTopicStatus(currentDept.id, t.id)}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 underline cursor-pointer"
                      >
                        {t.isCompleted ? 'Mark Pending' : 'Mark Done'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col: AI Content Generator & Project Agents */}
        <div className="space-y-6">
          {/* AI Script Generator */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">
                AI Script & Post Studio for {currentDept.name}
              </h3>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Custom Topic Context
              </label>
              <textarea
                rows={3}
                value={topicPrompt}
                onChange={(e) => setTopicPrompt(e.target.value)}
                placeholder={`e.g. Write a viral Facebook/YouTube script for ${currentDept.name}...`}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={handleGenerateProjectScript}
              disabled={isGenerating}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl transition shadow-xs flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Video className="w-4 h-4 text-amber-300" />
              <span>{isGenerating ? 'Generating Script...' : 'Generate Video Script & Post'}</span>
            </button>

            {generatedScript && (
              <div className="bg-slate-950 text-slate-200 p-3 rounded-xl border border-slate-800 font-mono text-[11px] whitespace-pre-wrap max-h-60 overflow-y-auto">
                {generatedScript}
              </div>
            )}
          </div>

          {/* Social Channels for this Project */}
          {projectBrand && projectBrand.accounts && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                Connected Social Media Accounts
              </h3>
              <div className="space-y-2">
                {projectBrand.accounts.map((acc) => (
                  <div key={acc.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <img src={acc.avatarUrl} alt={acc.handle} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                      <div>
                        <p className="font-bold text-slate-900">{acc.handle}</p>
                        <p className="text-[10px] text-slate-500 uppercase">{acc.platform} • {(acc.followers / 1000).toFixed(1)}k Followers</p>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
