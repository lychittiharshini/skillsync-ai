import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  ExternalLink, 
  BookOpen, 
  Code, 
  FileText, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Trophy, 
  PlayCircle,
  FolderGit2,
  Terminal,
  Layers,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RoadmapPhase, MilestoneTask, LearningResource } from '../types';

interface LearningRoadmapViewProps {
  roadmap: RoadmapPhase[];
  analysisId: string;
}

export const LearningRoadmapView: React.FC<LearningRoadmapViewProps> = ({
  roadmap,
  analysisId
}) => {
  // Store completed milestones in localStorage
  const storageKey = `skillgap_completed_milestones_${analysisId}`;
  const [completedMilestoneIds, setCompletedMilestoneIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [expandedPhases, setExpandedPhases] = useState<number[]>([1, 2]);

  // Calculate total milestones & progress
  const allMilestones = roadmap.flatMap(p => p.milestones);
  const totalMilestonesCount = allMilestones.length;
  const completedCount = completedMilestoneIds.length;
  const progressPercent = totalMilestonesCount > 0 
    ? Math.round((completedCount / totalMilestonesCount) * 100) 
    : 0;

  const toggleMilestone = (milestoneId: string) => {
    setCompletedMilestoneIds(prev => {
      let updated: string[];
      if (prev.includes(milestoneId)) {
        updated = prev.filter(id => id !== milestoneId);
      } else {
        updated = [...prev, milestoneId];
        // Trigger celebratory confetti on new completion
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const togglePhaseExpand = (phaseNum: number) => {
    setExpandedPhases(prev => 
      prev.includes(phaseNum) ? prev.filter(n => n !== phaseNum) : [...prev, phaseNum]
    );
  };

  const getResourceIcon = (type: LearningResource['type']) => {
    switch (type) {
      case 'Book':
        return <BookOpen className="h-3.5 w-3.5 text-amber-500" />;
      case 'GitHub':
        return <FolderGit2 className="h-3.5 w-3.5 text-purple-500" />;
      case 'Doc':
        return <FileText className="h-3.5 w-3.5 text-blue-500" />;
      case 'Interactive':
        return <Terminal className="h-3.5 w-3.5 text-emerald-500" />;
      case 'Course':
        return <PlayCircle className="h-3.5 w-3.5 text-red-500" />;
      default:
        return <Layers className="h-3.5 w-3.5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Overall Progress Tracker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-semibold mb-2 border border-indigo-200 dark:border-indigo-800">
              <Sparkles className="h-3.5 w-3.5" />
              Tailored Engineering Sprint
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Personalized Skill-Bridging Roadmap
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              Sequenced milestones engineered to systematically close high-priority gaps through verified books, official architecture docs, and hands-on deliverables.
            </p>
          </div>

          {/* Progress Card */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 min-w-[260px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white font-black text-sm shrink-0">
              {progressPercent}%
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-900 dark:text-white">Curriculum Progress</span>
                <span className="text-indigo-600 dark:text-indigo-400">{completedCount}/{totalMilestonesCount} done</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phase Cards Timeline */}
      <div className="space-y-4">
        {roadmap.map((phase) => {
          const isExpanded = expandedPhases.includes(phase.phaseNumber);
          const phaseMilestones = phase.milestones || [];
          const phaseCompletedCount = phaseMilestones.filter(m => completedMilestoneIds.includes(m.id || m.title)).length;
          const isPhaseDone = phaseMilestones.length > 0 && phaseCompletedCount === phaseMilestones.length;

          return (
            <div 
              key={phase.phaseNumber}
              className={`rounded-2xl border transition-all ${
                isPhaseDone 
                  ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-900/40 dark:bg-emerald-950/10'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              } shadow-sm overflow-hidden`}
            >
              {/* Phase Header Accordion */}
              <div 
                onClick={() => togglePhaseExpand(phase.phaseNumber)}
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition select-none"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-black text-sm ${
                    isPhaseDone 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-indigo-600 text-white'
                  }`}>
                    {isPhaseDone ? <CheckCircle2 className="h-5 w-5" /> : `0${phase.phaseNumber}`}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {phase.phaseTitle}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {phase.durationWeeks}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Theme: <span className="font-semibold text-slate-700 dark:text-slate-300">{phase.theme}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                    {phaseCompletedCount}/{phaseMilestones.length} Milestones
                  </span>
                  <div className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </div>
              </div>

              {/* Phase Content (Expanded) */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  
                  {/* Target Outcomes */}
                  {phase.targetOutcomes && phase.targetOutcomes.length > 0 && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                        Target Competency Outcomes:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {phase.targetOutcomes.map((outcome, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                            <span>{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Milestones List */}
                  <div className="space-y-4">
                    {phaseMilestones.map((milestone, mIdx) => {
                      const mId = milestone.id || `${phase.phaseNumber}-${mIdx}`;
                      const isCompleted = completedMilestoneIds.includes(mId);

                      return (
                        <div 
                          key={mId}
                          className={`rounded-xl border p-4.5 transition ${
                            isCompleted 
                              ? 'border-emerald-300/80 bg-emerald-50/30 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-850/60'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              {/* Checkbox trigger */}
                              <button
                                type="button"
                                onClick={() => toggleMilestone(mId)}
                                className="mt-0.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none transition shrink-0"
                                title={isCompleted ? "Mark incomplete" : "Mark milestone complete"}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                                ) : (
                                  <Circle className="h-5 w-5 text-slate-400 hover:text-indigo-600" />
                                )}
                              </button>

                              <div className="space-y-1.5 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className={`text-sm font-bold ${
                                    isCompleted 
                                      ? 'line-through text-slate-500 dark:text-slate-400' 
                                      : 'text-slate-900 dark:text-white'
                                  }`}>
                                    {milestone.title}
                                  </h4>
                                  <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                                    <Clock className="h-3 w-3" />
                                    ~{milestone.estimatedHours} hrs
                                  </span>
                                </div>

                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {milestone.description}
                                </p>

                                {/* Skills covered badges */}
                                {milestone.skillsCovered && (
                                  <div className="flex flex-wrap gap-1 pt-1">
                                    {milestone.skillsCovered.map((sc, i) => (
                                      <span key={i} className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
                                        {sc}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Curated Resources Links */}
                          {milestone.resources && milestone.resources.length > 0 && (
                            <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                                Curated Technical Resources:
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {milestone.resources.map((res, rIdx) => (
                                  <a
                                    key={rIdx}
                                    href={res.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-indigo-50/50 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 transition group text-left"
                                  >
                                    <div className="p-1 rounded bg-white dark:bg-slate-800 shadow-2xs mt-0.5">
                                      {getResourceIcon(res.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="text-xs font-semibold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                          {res.title}
                                        </span>
                                        <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-indigo-600 shrink-0" />
                                      </div>
                                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                        {res.keyTakeaway}
                                      </p>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Hands-on Capstone Challenge */}
                          {milestone.handsOnChallenge && (
                            <div className="mt-3 p-3 rounded-xl bg-slate-900 text-white dark:bg-black/80 border border-slate-800">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 mb-1">
                                <Terminal className="h-3.5 w-3.5" />
                                <span>Hands-on Proof-of-Skill Challenge: {milestone.handsOnChallenge.title}</span>
                              </div>
                              <p className="text-xs text-slate-300 mb-1.5 leading-relaxed">
                                {milestone.handsOnChallenge.description}
                              </p>
                              <div className="text-[11px] text-emerald-300 font-medium">
                                <span className="text-slate-400">Deliverable: </span>
                                {milestone.handsOnChallenge.deliverable}
                              </div>
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
