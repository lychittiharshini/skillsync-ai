import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  Target, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Calendar, 
  Lightbulb, 
  Zap,
  RotateCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { AIAnalysis } from '../types';

export const AIInsightsPage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState<boolean>(true);

  const fetchAIAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.generateAIAnalysis();
      setAnalysis(res.analysis);
      await refreshUser();
    } catch (err: any) {
      if (err.response?.status === 400) {
        setHasCompletedAssessment(false);
      } else {
        setError(err.response?.data?.error || 'Failed to generate AI career strategy.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIAnalysis();
  }, [user?.targetCareerId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md flex items-center space-x-1.5 w-fit">
              <Brain className="w-3.5 h-3.5" />
              <span>Gemini 3.7 Flash Engine</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              AI Career Strategy & Gap Synthesis
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Principal-level career evaluation synthesizing your empirical assessment scores, root-cause gaps, and phased learning execution plan.
            </p>
          </div>

          <button
            onClick={fetchAIAnalysis}
            disabled={loading}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Synthesizing...' : 'Regenerate Analysis'}</span>
          </button>
        </div>
      </div>

      {!hasCompletedAssessment ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-xl space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mx-auto">
            <Brain className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white">Diagnostic Assessment Required</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            The AI Career Strategist requires empirical assessment scores to diagnose your specific strengths and gap root-causes.
          </p>
          <div className="pt-2">
            <Link
              to="/assessment"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 hover:scale-105 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Take Diagnostic Exam</span>
            </Link>
          </div>
        </div>
      ) : loading ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 border-3 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-white">Synthesizing Diagnostic Matrix with Gemini AI...</p>
          <p className="text-xs text-slate-400">Evaluating benchmark distributions, root causes, and roadmap milestones</p>
        </div>
      ) : analysis ? (
        <div className="space-y-8 animate-fadeIn">
          {/* Executive Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3">
            <h2 className="text-base font-bold text-indigo-300 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Executive Career Brief</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
              {analysis.executiveSummary}
            </p>
          </div>

          {/* Strengths & Weaknesses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-emerald-400 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Identified Core Strengths</span>
              </h3>

              <div className="space-y-3">
                {analysis.strengths.map((s, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                    <p className="text-xs font-bold text-white">{s.skill}</p>
                    <p className="text-xs text-slate-300">{s.highlight}</p>
                    <p className="text-[11px] text-emerald-400/90 font-medium">
                      💡 Competitive Advantage: {s.competitiveAdvantage}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weaknesses / Gaps */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-rose-400 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Primary Gap Root-Causes</span>
              </h3>

              <div className="space-y-3">
                {analysis.weaknesses.map((w, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-white">{w.skill}</p>
                      <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">
                        -{w.gapPercentage}% Delta
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{w.rootCause}</p>
                    <p className="text-[11px] text-rose-400/80 font-medium">
                      ⚠️ Business Impact: {w.businessImpact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strategic Context */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Target className="w-4 h-4 text-cyan-400" />
              <span>Why These Skills Matter in Production</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {analysis.whyTheseSkillsMatter}
            </p>
          </div>

          {/* Suggested Phased Learning Order */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>Suggested 3-Phase Execution Roadmap</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {analysis.suggestedLearningOrder.map((step) => (
                <div key={step.stepNumber} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                      Phase {step.stepNumber}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{step.timeframe}</span>
                  </div>

                  <h4 className="text-xs font-bold text-white">{step.title}</h4>
                  <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-850">
                    <span className="font-semibold text-slate-300">Deliverable: </span>
                    {step.keyDeliverable}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Tips */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Practical Improvement Advice</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analysis.practicalImprovementTips.map((tip, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <span className="text-amber-400 font-bold">•</span>
                  <span className="leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
