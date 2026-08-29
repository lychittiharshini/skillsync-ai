import React from 'react';
import { 
  X, 
  History, 
  Trash2, 
  ArrowRight, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Award,
  Layers
} from 'lucide-react';
import { AnalysisResult } from '../types';

interface AnalysisHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedAnalyses: AnalysisResult[];
  onSelectAnalysis: (result: AnalysisResult) => void;
  onDeleteAnalysis: (id: string) => void;
  onClearAll: () => void;
}

export const AnalysisHistoryDrawer: React.FC<AnalysisHistoryDrawerProps> = ({
  isOpen,
  onClose,
  savedAnalyses,
  onSelectAnalysis,
  onDeleteAnalysis,
  onClearAll
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-white p-6 shadow-2xl dark:bg-slate-900 flex flex-col h-full border-l border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Scan History
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
              {savedAnalyses.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {savedAnalyses.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <History className="h-8 w-8 mx-auto opacity-40" />
              <p className="text-xs">No previous resume analyses saved.</p>
            </div>
          ) : (
            savedAnalyses.map((item) => {
              const dateStr = item.timestamp 
                ? new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
                : 'Recent';

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-850 dark:hover:border-indigo-700 shadow-2xs space-y-2 transition group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                        {item.seniorityLevel}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.targetRole}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-slate-900 dark:text-white px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800">
                        {item.overallMatchScore}%
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteAnalysis(item.id);
                        }}
                        className="p-1 text-slate-400 hover:text-red-600 transition"
                        title="Delete record"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    Candidate: {item.candidateProfile?.name || 'Engineer'} ({item.candidateProfile?.inferredCurrentLevel})
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {dateStr}
                    </span>

                    <button
                      onClick={() => {
                        onSelectAnalysis(item);
                        onClose();
                      }}
                      className="font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Load Analysis</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {savedAnalyses.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <button
              onClick={onClearAll}
              className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
            >
              Clear History
            </button>
            <span className="text-[11px] text-slate-400">
              Stored locally on device
            </span>
          </div>
        )}

      </div>
    </div>
  );
};
