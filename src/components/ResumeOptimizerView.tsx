import React, { useState } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp 
} from 'lucide-react';
import { ResumeEnhancement } from '../types';

interface ResumeOptimizerViewProps {
  enhancements: ResumeEnhancement[];
}

export const ResumeOptimizerView: React.FC<ResumeOptimizerViewProps> = ({ enhancements }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-semibold mb-2 border border-indigo-200 dark:border-indigo-800">
          <Sparkles className="h-3.5 w-3.5" />
          Google X-Y-Z Impact Formula
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Resume Bullet Optimization & Impact Transformers
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Transform passive job duty descriptions into high-leverage engineering accomplishments (Accomplished [X], as measured by [Y], by doing [Z]) that demonstrate senior-level ownership and address your detected skill gaps.
        </p>
      </div>

      {/* Enhancements Grid */}
      <div className="grid grid-cols-1 gap-5">
        {enhancements.map((item, index) => {
          const isCopied = copiedIndex === index;

          return (
            <div 
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Target Gap Solved: {item.keyGapAddressed}
                </span>
                <button
                  onClick={() => handleCopy(item.improvedImpactBullet, index)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 dark:text-indigo-300 text-xs font-bold transition"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Improved Bullet</span>
                    </>
                  )}
                </button>
              </div>

              {/* Before vs After comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Before */}
                <div className="p-4 rounded-xl border border-rose-200/80 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Original / Common Weak Phrasing</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 italic font-mono">
                    "{item.originalWeakBullet || 'Worked on backend features and maintained database queries.'}"
                  </p>
                </div>

                {/* After */}
                <div className="p-4 rounded-xl border border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>High-Signal Optimized Bullet (X-Y-Z Metric Driven)</span>
                  </div>
                  <p className="text-xs text-slate-900 dark:text-white font-mono font-medium">
                    "{item.improvedImpactBullet}"
                  </p>
                </div>
              </div>

              {/* Reasoning */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">Why this works: </span>
                  {item.reasoning}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
