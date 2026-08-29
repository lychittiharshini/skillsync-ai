import React from 'react';
import { 
  Sparkles, 
  History, 
  Download, 
  FileText, 
  Compass, 
  CheckCircle2, 
  Briefcase, 
  Terminal, 
  Layers,
  BrainCircuit,
  User,
  Award,
  LogIn
} from 'lucide-react';
import { AnalysisResult, UserAccount } from '../types';

interface NavbarProps {
  currentResult: AnalysisResult | null;
  currentUser: UserAccount | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenHistory: () => void;
  onNewAnalysis: () => void;
  onExportReport: () => void;
  onOpenAuth: () => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentResult,
  currentUser,
  activeTab,
  setActiveTab,
  onOpenHistory,
  onNewAnalysis,
  onExportReport,
  onOpenAuth,
  savedCount
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onNewAnalysis}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  SkillGap<span className="text-indigo-600 dark:text-indigo-400">.AI</span>
                </span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  SWE Career Engine
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Skill Benchmarking & Diagnostic Exams
              </p>
            </div>
          </button>
        </div>

        {/* Navigation Tabs (When analysis exists or anytime for exams) */}
        {currentResult && (
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('overview')}
              id="nav-tab-overview"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'overview'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('matrix')}
              id="nav-tab-matrix"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'matrix'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Skills Matrix
            </button>
            <button
              onClick={() => setActiveTab('exam')}
              id="nav-tab-exam"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'exam'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-white font-semibold'
              }`}
            >
              <BrainCircuit className="h-3.5 w-3.5" />
              Skill Exams
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              id="nav-tab-roadmap"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Roadmap
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              id="nav-tab-projects"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'projects'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Projects
            </button>
            <button
              onClick={() => setActiveTab('drills')}
              id="nav-tab-drills"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'drills'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Drills
            </button>
            <button
              onClick={() => setActiveTab('resume-optimizer')}
              id="nav-tab-optimizer"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                activeTab === 'resume-optimizer'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Polish
            </button>
          </nav>
        )}

        {/* Action Controls & User Auth */}
        <div className="flex items-center gap-2">
          {currentResult && (
            <>
              <button
                onClick={onNewAnalysis}
                id="btn-new-analysis"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750 transition"
              >
                New Scan
              </button>
              
              <button
                onClick={onExportReport}
                id="btn-export-report"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300 transition"
                title="Export analysis summary"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export</span>
              </button>
            </>
          )}

          <button
            onClick={onOpenHistory}
            id="btn-open-history"
            className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750 transition"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">History</span>
            {savedCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                {savedCount}
              </span>
            )}
          </button>

          {/* User Profile / Login Button */}
          {currentUser ? (
            <button
              onClick={onOpenAuth}
              id="btn-user-profile"
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-750 transition"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold text-xs shadow-xs">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                  {currentUser.name.split(' ')[0]}
                </div>
                {currentUser.verifiedBadges && currentUser.verifiedBadges.length > 0 && (
                  <div className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                    <Award className="h-2.5 w-2.5" />
                    <span>{currentUser.verifiedBadges.length} Badges</span>
                  </div>
                )}
              </div>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              id="btn-sign-in"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-3.5 py-1.5 text-xs font-bold shadow-sm shadow-indigo-500/20 hover:from-indigo-700 hover:to-violet-700 active:scale-[0.99] transition"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In / Register</span>
            </button>
          )}

        </div>
      </div>

      {/* Mobile Tab Bar */}
      {currentResult && (
        <div className="flex lg:hidden overflow-x-auto px-4 py-2 border-t border-slate-200 dark:border-slate-800 gap-1.5 bg-slate-50/50 dark:bg-slate-900/50 no-scrollbar">
          {[
            { id: 'overview', label: 'Overview', icon: Compass },
            { id: 'matrix', label: 'Skills Matrix', icon: Layers },
            { id: 'exam', label: 'Skill Exams', icon: BrainCircuit },
            { id: 'roadmap', label: 'Roadmap', icon: CheckCircle2 },
            { id: 'projects', label: 'Projects', icon: Briefcase },
            { id: 'drills', label: 'Drills', icon: Terminal },
            { id: 'resume-optimizer', label: 'Polish', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                }`}
              >
                <Icon className="h-3 w-3" />
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
