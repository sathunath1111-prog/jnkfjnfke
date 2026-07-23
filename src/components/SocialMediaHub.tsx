import { useState } from 'react';
import {
  Share2,
  Sparkles,
  Clock,
  Building2,
  Check,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Brand, SocialPost, SheetDepartment } from '../types';

interface SocialMediaHubProps {
  brands: Brand[];
  activeBrandId: string;
  setActiveBrandId: (id: string) => void;
  posts: SocialPost[];
  departments?: SheetDepartment[];
  onGenerateSocialPost: (brandId: string, platform: 'facebook' | 'instagram' | 'tiktok' | 'youtube', productContext?: string) => Promise<void>;
}

export function SocialMediaHub({
  brands,
  activeBrandId,
  setActiveBrandId,
  posts,
  departments = [],
  onGenerateSocialPost,
}: SocialMediaHubProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<'facebook' | 'instagram' | 'tiktok' | 'youtube'>('facebook');
  const [productContextPrompt, setProductContextPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(posts[0] || null);

  const currentBrand = brands.find((b) => b.id === activeBrandId) || brands[0];
  const brandPosts = posts.filter((p) => p.brandId === activeBrandId);

  // Find corresponding Google Sheet department tab
  const currentDept = departments.find(
    (d) => d.id === activeBrandId || d.name.toLowerCase().includes(currentBrand?.name.toLowerCase() || '')
  );

  const googleSheetUrl = 'https://docs.google.com/spreadsheets/d/1RCZOYIMNUcsdM7pSupeMt4v_NhOccIohjzuXzNg4BIU/edit?usp=sharing';

  const handleGenerateClick = async (overridePrompt?: string) => {
    const promptToUse = overridePrompt || productContextPrompt;
    setIsGenerating(true);
    await onGenerateSocialPost(activeBrandId, selectedPlatform, promptToUse);
    setIsGenerating(false);
    setProductContextPrompt('');
  };

  const getPlatformBadgeColor = (p: SocialPost['platform']) => {
    switch (p) {
      case 'instagram':
        return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'tiktok':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'youtube':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getPlatformUrl = (platform: string, handle: string) => {
    const cleanHandle = handle.replace('@', '');
    switch (platform) {
      case 'facebook':
        return `https://facebook.com/${cleanHandle}`;
      case 'youtube':
        return `https://youtube.com/@${cleanHandle}`;
      case 'instagram':
        return `https://instagram.com/${cleanHandle}`;
      case 'tiktok':
        return `https://tiktok.com/@${cleanHandle}`;
      default:
        return `https://google.com/search?q=${encodeURIComponent(handle)}`;
    }
  };

  const totalAccountCount = brands.reduce((acc, b) => acc + (b.accounts?.length || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Header & Clean Brand Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Share2 className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-slate-900">Brand-Wise Social Media Accounts & Studio</h2>
            </div>
            <p className="text-slate-500 text-xs mt-1">
              Social media accounts mapped by brand and channel from your live Google Sheet tab. Monitor accounts and generate AI video scripts.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href={googleSheetUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center space-x-1.5 hover:bg-emerald-100 transition"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Source Google Sheet</span>
              <ExternalLink className="w-3 h-3 text-emerald-600" />
            </a>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl">
              Accounts: <strong className="text-indigo-600 font-extrabold">{totalAccountCount} Connected</strong>
            </span>
          </div>
        </div>

        {/* Brand Switcher Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider text-[10px] shrink-0 mr-1">
            Select Brand / Project:
          </span>
          {brands.map((b) => {
            const isSelected = activeBrandId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setActiveBrandId(b.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition cursor-pointer whitespace-nowrap border ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{b.logo}</span>
                <span>{b.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isSelected ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-600'}`}>
                  {b.accounts?.length || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand-Wise Social Accounts Cards Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <span className="text-xl">{currentBrand.logo}</span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">{currentBrand.name} Social Accounts</h3>
              <p className="text-xs text-slate-500 font-medium">Channel Niche: {currentBrand.niche}</p>
            </div>
          </div>

          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Account Feeds</span>
          </span>
        </div>

        {/* Social Accounts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {currentBrand.accounts.map((acc) => {
            const isSelected = selectedPlatform === acc.platform;
            const profileUrl = getPlatformUrl(acc.platform, acc.handle);

            return (
              <div
                key={acc.id}
                className={`border rounded-xl p-3.5 flex flex-col justify-between transition ${
                  isSelected
                    ? 'bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-400/20 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setSelectedPlatform(acc.platform as any)}>
                  <img
                    src={acc.avatarUrl}
                    alt={acc.handle}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-slate-500">{acc.platform}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate">{acc.handle}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px]">
                  <span className="text-slate-500 font-medium">
                    {(acc.followers / 1000).toFixed(1)}k Followers
                  </span>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline font-bold flex items-center space-x-1"
                    title="Open Real Source Profile Link"
                  >
                    <span>View Profile</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Google Sheet Tab Topics & Content Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Google Sheet Tab Topics for Current Brand */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Google Sheet Tab Topics</h3>
            </div>
            <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
              {currentDept?.channel || currentBrand.name}
            </span>
          </div>

          <p className="text-xs text-slate-500">
            Real topic items extracted directly from Google Sheet tab for <strong className="text-slate-800">{currentBrand.name}</strong>:
          </p>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {!currentDept || currentDept.topics.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center italic">
                No topic rows found in sheet for this brand.
              </p>
            ) : (
              currentDept.topics.map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 hover:bg-slate-100/80 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 leading-snug">{t.topic}</p>
                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                        t.isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[10px]">
                    <span className="text-slate-500 font-mono">Date: {t.scheduledDate}</span>
                    <button
                      onClick={() => handleGenerateClick(t.topic)}
                      disabled={isGenerating}
                      className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center space-x-1 cursor-pointer disabled:opacity-50"
                    >
                      <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span>Generate Script</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <a
            href={googleSheetUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center space-x-2 border border-slate-200"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>Open Tab in Google Sheets</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>

        {/* Middle & Right 2 Cols: Content Studio & Output Queue */}
        <div className="lg:col-span-2 space-y-6">
          {/* Studio Prompt Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">AI Social Video & Script Generator</h3>
              </div>
              <span className="text-xs text-slate-500 font-medium">Powered by Gemini 3.6 Flash</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Target Platform Channel</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['facebook', 'youtube', 'instagram', 'tiktok'] as const).map((plat) => (
                    <button
                      key={plat}
                      onClick={() => setSelectedPlatform(plat)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold capitalize border transition cursor-pointer ${
                        selectedPlatform === plat
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Topic Prompt / Custom Video Subject
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={productContextPrompt}
                    onChange={(e) => setProductContextPrompt(e.target.value)}
                    placeholder="Enter topic title or select a Google Sheet topic from the left panel..."
                    className="flex-1 bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={() => handleGenerateClick()}
                    disabled={isGenerating || !productContextPrompt.trim()}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-xs flex items-center space-x-2 cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isGenerating ? 'Generating...' : 'Generate Script'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Generated Posts Queue */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Generated Scripts & Content Output</h3>
              <span className="text-xs text-slate-500">{brandPosts.length} Items for {currentBrand.name}</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {brandPosts.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-500">
                    No scripts generated yet for <strong className="text-slate-800">{currentBrand.name}</strong>.
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Click "Generate Script" on any Google Sheet topic on the left to create a full script!
                  </p>
                </div>
              ) : (
                brandPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className={`p-4 rounded-xl border transition cursor-pointer ${
                      selectedPost?.id === post.id
                        ? 'bg-indigo-50/60 border-indigo-300 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-bold uppercase border px-2 py-0.5 rounded-full ${getPlatformBadgeColor(post.platform)}`}>
                            {post.platform}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{post.title}</span>
                        </div>
                        <p className="text-xs text-slate-700 mt-2 leading-relaxed">{post.caption}</p>
                      </div>
                    </div>

                    {post.script && (
                      <div className="mt-3 bg-white p-3 rounded-lg border border-slate-200 text-[11px] text-slate-800 font-mono whitespace-pre-wrap">
                        <strong className="text-indigo-700 block mb-1">🎬 AI Video Script:</strong>
                        {post.script}
                      </div>
                    )}

                    <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                      <div className="flex items-center space-x-1">
                        {(post.hashtags || []).map((h, i) => (
                          <span key={i} className="text-indigo-600 font-medium">{h} </span>
                        ))}
                      </div>

                      <span className="font-mono text-emerald-700 flex items-center gap-1 font-semibold">
                        <Clock className="w-3 h-3" /> {post.scheduledTime}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


