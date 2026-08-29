import React, { useState } from 'react';
import { 
  Briefcase, 
  Layers, 
  Copy, 
  Check, 
  Sparkles, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  ArrowRight,
  Code2
} from 'lucide-react';
import { PortfolioProject } from '../types';

interface PortfolioProjectsViewProps {
  projects: PortfolioProject[];
}

export const PortfolioProjectsView: React.FC<PortfolioProjectsViewProps> = ({ projects }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyBullet = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getDifficultyBadge = (diff: PortfolioProject['difficulty']) => {
    switch (diff) {
      case 'Staff-Level':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case 'Advanced':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-semibold mb-2 border border-indigo-200 dark:border-indigo-800">
          <Cpu className="h-3.5 w-3.5" />
          Production-Grade Portfolio Architecture
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          "Gap-Killer" Project Blueprints
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Recruiters and hiring managers discount trivial todo apps or tutorial clones. These system-level project blueprints are explicitly designed to prove your missing senior capabilities in distributed state, concurrency, and scale.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project, index) => {
          const isCopied = copiedId === project.id;

          return (
            <div 
              key={project.id || index}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5"
            >
              {/* Project Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-600 text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                    {project.tagline}
                  </p>
                </div>

                <span className={`inline-flex items-center text-xs font-bold px-3 py-1 rounded-full border self-start sm:self-auto ${getDifficultyBadge(project.difficulty)}`}>
                  {project.difficulty} Scope
                </span>
              </div>

              {/* Target Gaps Solved Badges */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Critical Gaps Neutralized by this Project:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.targetGapsSolved.map((gap, gIdx) => (
                    <span 
                      key={gIdx}
                      className="px-2.5 py-1 rounded-md bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 text-xs font-semibold"
                    >
                      ✓ {gap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture Blueprint & Tech Stack */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8 p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                    <Layers className="h-4 w-4 text-indigo-500" />
                    System Architecture Overview
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.architectureOverview}
                  </p>
                </div>

                <div className="md:col-span-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                    <Code2 className="h-4 w-4 text-indigo-500" />
                    Recommended Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.recommendedTechStack.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-[11px] font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Features to Implement Checklist */}
              {project.keyFeaturesToBuild && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Core Engineering Milestones to Build:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.keyFeaturesToBuild.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50/70 dark:bg-slate-850/50 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Copyable Resume Bullet Point (Google X-Y-Z formula) */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    Ready-to-Use Resume Impact Bullet (Once Built)
                  </span>
                  <button
                    onClick={() => handleCopyBullet(project.id, project.resumeBulletTemplate)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Bullet</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-200 italic font-mono leading-relaxed">
                  "{project.resumeBulletTemplate}"
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
