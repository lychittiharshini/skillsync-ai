import React, { useState } from 'react';
import { 
  Terminal, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb,
  ShieldCheck,
  Zap,
  RotateCcw
} from 'lucide-react';
import { InterviewDrill, InterviewEvaluation } from '../types';

interface InterviewDrillArenaProps {
  drills: InterviewDrill[];
  targetRole: string;
  seniorityLevel: string;
}

export const InterviewDrillArena: React.FC<InterviewDrillArenaProps> = ({
  drills,
  targetRole,
  seniorityLevel
}) => {
  const [selectedDrillIndex, setSelectedDrillIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [evaluations, setEvaluations] = useState<{ [key: string]: InterviewEvaluation }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showHints, setShowHints] = useState<{ [key: string]: boolean }>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeDrill = drills[selectedDrillIndex];
  if (!activeDrill) return null;

  const currentAnswer = userAnswers[activeDrill.id] || '';
  const currentEval = evaluations[activeDrill.id];
  const areHintsOpen = showHints[activeDrill.id] || false;

  const handleAnswerChange = (val: string) => {
    setUserAnswers(prev => ({ ...prev, [activeDrill.id]: val }));
  };

  const toggleHints = () => {
    setShowHints(prev => ({ ...prev, [activeDrill.id]: !prev[activeDrill.id] }));
  };

  const handleEvaluate = async () => {
    if (!currentAnswer.trim() || currentAnswer.trim().length < 15) {
      alert('Please type a more thorough response (at least a couple of sentences detailing your architecture, data model, or tradeoffs).');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/evaluate-interview-drill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeDrill.question,
          candidateAnswer: currentAnswer,
          targetedGap: activeDrill.targetedGap,
          targetRole,
          seniorityLevel
        })
      });

      if (!res.ok) {
        throw new Error(`Evaluation failed with status: ${res.status}`);
      }

      const data = await res.json();
      setEvaluations(prev => ({ ...prev, [activeDrill.id]: data }));
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Failed to get evaluation from AI Bar Raiser.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getVerdictBadge = (verdict: InterviewEvaluation['verdict']) => {
    switch (verdict) {
      case 'Strong Hire':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300';
      case 'Lean Hire':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-300';
      case 'Borderline':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300';
      default:
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-semibold mb-2 border border-indigo-200 dark:border-indigo-800">
          <Terminal className="h-3.5 w-3.5" />
          Interactive System Design & Concurrency Arena
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          AI Technical Bar Raiser Drill Arena
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Practice realistic {seniorityLevel} questions addressing your identified skill gaps. Submit your architecture or trade-off reasoning to receive instant evaluation and the model Staff-level answer.
        </p>
      </div>

      {/* Drill Selector Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-1 no-scrollbar">
        {drills.map((drill, index) => {
          const isSelected = selectedDrillIndex === index;
          const hasEval = !!evaluations[drill.id];

          return (
            <button
              key={drill.id || index}
              onClick={() => setSelectedDrillIndex(index)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition shrink-0 ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-200 ring-1 ring-indigo-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-[10px]">
                {index + 1}
              </span>
              <span>{drill.category}</span>
              {hasEval && (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Drill Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Question Details & Interactive Textarea */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Targeting Gap: {activeDrill.targetedGap}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {activeDrill.difficulty} Difficulty
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
              {activeDrill.question}
            </h3>

            {/* Evaluation Criteria Checklist */}
            {activeDrill.evaluationCriteria && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Interviewer Rubric Expectations:
                </span>
                <div className="space-y-1">
                  {activeDrill.evaluationCriteria.map((crit, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                      <span>{crit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expandable Hints */}
            {activeDrill.hints && activeDrill.hints.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={toggleHints}
                  className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 select-none"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{areHintsOpen ? 'Hide Hints' : 'Stuck? Reveal Architectural Hints'}</span>
                  {areHintsOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>

                {areHintsOpen && (
                  <div className="mt-2 p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/60 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                    {activeDrill.hints.map((hint, hIdx) => (
                      <p key={hIdx}>• {hint}</p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Answer Input Area */}
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Your Architecture Proposal & Solution (Markdown supported):
              </label>
              <textarea
                value={currentAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Break down your approach: 1) Scale estimations & functional assumptions 2) High-level component architecture 3) Data model & indexing 4) Deep-dive into concurrency, bottlenecks, and failure modes..."
                rows={9}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-xs font-mono text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {errorMessage}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-400">
                {currentAnswer.split(/\s+/).filter(Boolean).length} words
              </span>

              <button
                type="button"
                onClick={handleEvaluate}
                disabled={isSubmitting || !currentAnswer.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-500/20 disabled:opacity-50 disabled:pointer-events-none transition"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Bar Raiser Evaluating...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Evaluate with AI Bar Raiser</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Right Column: AI Bar Raiser Feedback & Model Answer */}
        <div className="lg:col-span-5">
          {currentEval ? (
            <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm dark:border-indigo-900/60 dark:bg-slate-900 space-y-4 animate-fadeIn">
              
              {/* Verdict Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Interview Evaluation Verdict
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${getVerdictBadge(currentEval.verdict)}`}>
                      {currentEval.verdict}
                    </span>
                    <span className="text-sm font-black text-slate-900 dark:text-white">
                      Score: {currentEval.score}/100
                    </span>
                  </div>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Award className="h-5 w-5" />
                </div>
              </div>

              {/* Strengths */}
              {currentEval.strengths && (
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Key Architectural Strengths:
                  </span>
                  <div className="space-y-1">
                    {currentEval.strengths.map((str, sIdx) => (
                      <p key={sIdx} className="text-xs text-slate-700 dark:text-slate-300 pl-4 border-l-2 border-emerald-500">
                        {str}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Critical Gaps Identified */}
              {currentEval.criticalGapsIdentified && (
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Critical Blindspots / Missing Depth:
                  </span>
                  <div className="space-y-1">
                    {currentEval.criticalGapsIdentified.map((gap, gIdx) => (
                      <p key={gIdx} className="text-xs text-slate-700 dark:text-slate-300 pl-4 border-l-2 border-rose-500">
                        {gap}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Model Staff-Engineer Answer */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Staff Engineer Model Response:
                </span>
                <div className="p-3.5 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono leading-relaxed whitespace-pre-wrap dark:bg-black/90 border border-slate-800 max-h-64 overflow-y-auto">
                  {currentEval.idealStaffEngineerAnswer}
                </div>
              </div>

            </div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50 text-center text-slate-400">
              <Terminal className="h-8 w-8 mb-2 opacity-50 text-indigo-500" />
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Awaiting Solution Submission
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mt-1">
                Type your system architecture proposal or reasoning on the left and submit to receive instant bar raiser analysis.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
