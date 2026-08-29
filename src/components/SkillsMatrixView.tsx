import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Trash2, 
  Search, 
  Filter, 
  Sparkles, 
  BookOpen, 
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Info,
  BrainCircuit
} from 'lucide-react';
import { SkillsBreakdown } from '../types';

interface SkillsMatrixViewProps {
  skillsBreakdown: SkillsBreakdown;
  onOpenDeepDive: (skillName: string) => void;
  onTakeExam?: (skillName: string) => void;
}

export const SkillsMatrixView: React.FC<SkillsMatrixViewProps> = ({
  skillsBreakdown,
  onOpenDeepDive,
  onTakeExam
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'missing' | 'partial' | 'matched' | 'deprecated'>('all');

  const {
    matchedSkills = [],
    partialSkills = [],
    missingCriticalSkills = [],
    obsoleteOrLowImpactSkills = []
  } = skillsBreakdown;

  // Collect unique categories
  const allCategories = Array.from(
    new Set([
      ...matchedSkills.map(s => s.category),
      ...partialSkills.map(s => s.category),
      ...missingCriticalSkills.map(s => s.category),
    ].filter(Boolean))
  );

  // Filter skills based on search and category
  const filteredMatched = matchedSkills.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.evidenceFromResume.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const filteredPartial = partialSkills.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.gapDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const filteredMissing = missingCriticalSkills.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.whyItMatters.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const filteredDeprecated = obsoleteOrLowImpactSkills.filter(s => {
    return s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.suggestion.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Engineering Skills Matrix & Gap Taxonomy</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {matchedSkills.length + partialSkills.length + missingCriticalSkills.length} Total Assessed
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Categorized audit of validated strengths, partial depth gaps, critical missing requirements, and testable credentials.
          </p>
        </div>

        {/* Search Bar & Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search assessed skills..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {allCategories.length > 0 && (
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">All Domains ({allCategories.length})</option>
              {allCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Pill Filter Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-1 no-scrollbar">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
            activeTab === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
          }`}
        >
          All Skills ({matchedSkills.length + partialSkills.length + missingCriticalSkills.length + obsoleteOrLowImpactSkills.length})
        </button>
        <button
          onClick={() => setActiveTab('missing')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
            activeTab === 'missing'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50 dark:bg-slate-800 dark:text-rose-400 dark:border-rose-900/50'
          }`}
        >
          Critical Gaps ({missingCriticalSkills.length})
        </button>
        <button
          onClick={() => setActiveTab('partial')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
            activeTab === 'partial'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-white text-amber-700 border border-amber-200 hover:bg-amber-50 dark:bg-slate-800 dark:text-amber-400 dark:border-amber-900/50'
          }`}
        >
          Partial Depth ({partialSkills.length})
        </button>
        <button
          onClick={() => setActiveTab('matched')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
            activeTab === 'matched'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-400 dark:border-emerald-900/50'
          }`}
        >
          Validated Matches ({matchedSkills.length})
        </button>
        <button
          onClick={() => setActiveTab('deprecated')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
            activeTab === 'deprecated'
              ? 'bg-slate-700 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
          }`}
        >
          Low-ROI / Deprecated ({obsoleteOrLowImpactSkills.length})
        </button>
      </div>

      {/* Grid Categories */}
      <div className="space-y-6">
        
        {/* 1. Missing Critical Skills */}
        {(activeTab === 'all' || activeTab === 'missing') && filteredMissing.length > 0 && (
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/30 p-6 dark:border-rose-950/80 dark:bg-rose-950/10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Missing Critical Requirements (Target Role Blockers)
                </h3>
                <p className="text-xs text-rose-700/80 dark:text-rose-400">
                  Non-negotiable architectural competencies missing or unevidenced in your profile for this level.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMissing.map((skill, index) => (
                <div 
                  key={index}
                  className="rounded-xl border border-rose-200/70 bg-white p-4 shadow-xs dark:border-rose-900/50 dark:bg-slate-900 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        {skill.category}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        {skill.learningCurve}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Why it matters: </span>
                    {skill.whyItMatters}
                  </p>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    {onTakeExam && (
                      <button
                        onClick={() => onTakeExam(skill.name)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                      >
                        <BrainCircuit className="h-3.5 w-3.5" />
                        Take Diagnostic Exam
                      </button>
                    )}
                    <button
                      onClick={() => onOpenDeepDive(skill.name)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                    >
                      <Sparkles className="h-3 w-3" />
                      Study Brief
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Partial / Depth Needed Skills */}
        {(activeTab === 'all' || activeTab === 'partial') && filteredPartial.length > 0 && (
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/30 p-6 dark:border-amber-950/80 dark:bg-amber-950/10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Partial Familiarity • Upscaling Depth Required
                </h3>
                <p className="text-xs text-amber-700/80 dark:text-amber-400">
                  Skills present on your resume, but lacking the architectural depth or high-scale evidence expected at target level.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPartial.map((skill, index) => (
                <div 
                  key={index}
                  className="rounded-xl border border-amber-200/70 bg-white p-4 shadow-xs dark:border-amber-900/50 dark:bg-slate-900 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {skill.category}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h4>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Priority: {skill.priority}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="p-2 rounded bg-slate-50 dark:bg-slate-850 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-500 block text-[10px] uppercase">Detected Level:</span>
                      {skill.currentLevel}
                    </div>
                    <div className="p-2 rounded bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-900 dark:text-indigo-200">
                      <span className="font-semibold text-indigo-500 block text-[10px] uppercase">Target Bar Expectation:</span>
                      {skill.expectedLevel}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Gap: </span>
                    {skill.gapDescription}
                  </p>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    {onTakeExam && (
                      <button
                        onClick={() => onTakeExam(skill.name)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                      >
                        <BrainCircuit className="h-3.5 w-3.5" />
                        Verify via Exam
                      </button>
                    )}
                    <button
                      onClick={() => onOpenDeepDive(skill.name)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400"
                    >
                      <Sparkles className="h-3 w-3" />
                      Study Brief
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Matched Core Strengths */}
        {(activeTab === 'all' || activeTab === 'matched') && filteredMatched.length > 0 && (
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/30 p-6 dark:border-emerald-950/80 dark:bg-emerald-950/10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Validated Strengths (Meets or Exceeds Bar)
                </h3>
                <p className="text-xs text-emerald-700/80 dark:text-emerald-400">
                  Strongly evidenced proficiencies aligning with target requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMatched.map((skill, index) => (
                <div 
                  key={index}
                  className="rounded-xl border border-emerald-200/70 bg-white p-4 shadow-xs dark:border-emerald-900/50 dark:bg-slate-900 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        {skill.category}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h4>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Level: {skill.level}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-850 text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-500 block text-[10px] uppercase">Evidence from Resume:</span>
                    {skill.evidenceFromResume}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    {onTakeExam && (
                      <button
                        onClick={() => onTakeExam(skill.name)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                      >
                        <BrainCircuit className="h-3.5 w-3.5" />
                        Test Mastery
                      </button>
                    )}
                    <button
                      onClick={() => onOpenDeepDive(skill.name)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400"
                    >
                      <Sparkles className="h-3 w-3" />
                      Refine
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Obsolete / Low-ROI Skills */}
        {(activeTab === 'all' || activeTab === 'deprecated') && filteredDeprecated.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Trash2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Obsolete or Low-ROI Items (Consider Deprecating on Resume)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Technologies that crowd resume real estate or anchor recruiter perception to legacy patterns.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDeprecated.map((skill, index) => (
                <div 
                  key={index}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 line-through opacity-80">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Low Signal
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Why remove: </span>
                    {skill.whyRemove}
                  </p>

                  <div className="p-2 rounded bg-indigo-50/50 dark:bg-indigo-950/20 text-xs text-indigo-900 dark:text-indigo-200">
                    <span className="font-semibold block text-[10px] uppercase text-indigo-600 dark:text-indigo-400">Replace With:</span>
                    {skill.suggestion}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
