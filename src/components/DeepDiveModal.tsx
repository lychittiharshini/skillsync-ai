import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  BookOpen, 
  Code2, 
  AlertTriangle, 
  ExternalLink, 
  Copy, 
  Check, 
  Layers, 
  ShieldCheck 
} from 'lucide-react';

interface DeepDiveModalProps {
  skillName: string | null;
  targetRole: string;
  level: string;
  onClose: () => void;
}

export const DeepDiveModal: React.FC<DeepDiveModalProps> = ({
  skillName,
  targetRole,
  level,
  onClose
}) => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  useEffect(() => {
    if (!skillName) return;

    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch('/api/generate-deep-dive', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ skillName, targetRole, level })
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to generate deep dive notes.');
        return res.json();
      })
      .then((json) => {
        if (isMounted) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Error loading study brief.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [skillName, targetRole, level]);

  if (!skillName) return null;

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-8 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-semibold mb-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Fast-Track Masterclass Brief
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {skillName}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Architectural internals & production patterns for {targetRole} ({level})
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
            <div className="h-8 w-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Synthesizing Technical Masterclass Notes with Gemini 3.7...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="my-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-xs">
            {error}
          </div>
        )}

        {/* Loaded Content */}
        {!loading && data && (
          <div className="mt-5 space-y-5">
            
            {/* Concept Under the Hood */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Core Mechanism & Under-The-Hood Design
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-850 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
                {data.coreConceptSummary}
              </p>
            </div>

            {/* Why Tier-1 Care */}
            {data.whyTopCompaniesCare && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Why Hiring Bars Evaluate This at {level}:
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {data.whyTopCompaniesCare}
                </p>
              </div>
            )}

            {/* Key Architecture Patterns */}
            {data.keyArchitecturePatterns && data.keyArchitecturePatterns.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Production Architecture Patterns:
                </h3>
                <div className="space-y-2">
                  {data.keyArchitecturePatterns.map((pat: any, i: number) => (
                    <div key={i} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850/60 text-xs space-y-1">
                      <span className="font-bold text-slate-900 dark:text-white">{pat.name}</span>
                      <p className="text-slate-600 dark:text-slate-300">{pat.explanation}</p>
                      {pat.tradeoffs && (
                        <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                          Tradeoffs: {pat.tradeoffs}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Code Snippet */}
            {data.productionCodeSnippet && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Code2 className="h-3.5 w-3.5 text-indigo-500" />
                    {data.productionCodeSnippet.description || 'Production Pattern Snippet'}
                  </span>
                  <button
                    onClick={() => handleCopyCode(data.productionCodeSnippet.code)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
                  >
                    {copiedCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto dark:bg-black/90 border border-slate-800">
                  <code>{data.productionCodeSnippet.code}</code>
                </pre>
              </div>
            )}

            {/* Pitfalls */}
            {data.commonPitfallsToAvoid && data.commonPitfallsToAvoid.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Common Interview Pitfalls to Avoid:
                </h3>
                <div className="space-y-1 text-xs">
                  {data.commonPitfallsToAvoid.map((pit: string, i: number) => (
                    <div key={i} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      <span>{pit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended References */}
            {data.recommendedBooksAndLinks && data.recommendedBooksAndLinks.length > 0 && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Authoritative References:
                </span>
                <div className="flex flex-wrap gap-2">
                  {data.recommendedBooksAndLinks.map((rec: any, i: number) => (
                    <a
                      key={i}
                      href={rec.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-850 dark:text-slate-300 dark:hover:text-white transition"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-amber-500" />
                      <span>{rec.title}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
