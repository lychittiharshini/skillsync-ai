import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  Play, 
  ArrowRight,
  Target
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { SkillScore } from '../types';

export const SkillsAnalysisPage: React.FC = () => {
  const { user } = useAuth();
  const [skillData, setSkillData] = useState<{
    hasData: boolean;
    overallReadiness: number | null;
    topSkillGaps: SkillScore[];
    strongestSkills: SkillScore[];
    weakestSkills: SkillScore[];
    allSkills?: SkillScore[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.getSkillGaps()
      .then(data => setSkillData(data))
      .catch(err => console.warn('Could not fetch skill gaps:', err))
      .finally(() => setLoading(false));
  }, [user?.targetCareerId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
              Diagnostic Skill Matrix
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Skill Gap & Competency Analysis
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Detailed empirical evaluation for <strong className="text-cyan-300">{user?.targetCareerName || 'Software Developer'}</strong> mapped against the senior industry benchmark.
            </p>
          </div>

          <Link
            to="/assessment"
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center space-x-2 transition-all hover:scale-105"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Retake Diagnostic</span>
          </Link>
        </div>
      </div>

      {!skillData || !skillData.hasData ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-xl space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
            <BarChart3 className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white">No Diagnostic Data Found</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Take the career skill assessment to generate your interactive skill radar and benchmark comparison matrix.
          </p>
          <div className="pt-2">
            <Link
              to="/assessment"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 hover:scale-105 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start Assessment</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-2">
              <span className="text-xs font-semibold text-slate-400">Total Skills Evaluated</span>
              <p className="text-3xl font-black text-white">{skillData.allSkills?.length || 0}</p>
              <p className="text-[11px] text-slate-500">Across core architectural domains</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-2">
              <span className="text-xs font-semibold text-slate-400">Skills Meeting Benchmark</span>
              <p className="text-3xl font-black text-emerald-400">{skillData.strongestSkills.length}</p>
              <p className="text-[11px] text-emerald-500/80">Proficiency ≥ 70%</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-2">
              <span className="text-xs font-semibold text-slate-400">Identified Gaps to Close</span>
              <p className="text-3xl font-black text-rose-400">{skillData.weakestSkills.length}</p>
              <p className="text-[11px] text-rose-400/80">Gap &gt; 0% from target 80%</p>
            </div>
          </div>

          {/* All Skills Detailed Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <Target className="w-5 h-5 text-cyan-400" />
              <span>Skill Gap Breakdown vs. 80% Benchmark</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillData.allSkills?.map((skill) => (
                <div key={skill.skillId} className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-200">{skill.skillName}</span>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded font-bold ${
                      skill.status === 'Strong'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : skill.status === 'Developing'
                        ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                        : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                    }`}>
                      {skill.status}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Candidate Score: <strong className="text-white">{skill.userScore}%</strong></span>
                      <span>Target: <strong className="text-emerald-400">80%</strong></span>
                    </div>

                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden relative">
                      {/* Target marker */}
                      <div className="absolute top-0 bottom-0 left-[80%] w-0.5 bg-emerald-400/80 z-10" />
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          skill.status === 'Strong' ? 'bg-emerald-500' : skill.status === 'Developing' ? 'bg-cyan-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${skill.userScore}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-[11px] pt-1">
                      <span className="text-slate-500">
                        {skill.gap > 0 ? `Gap: -${skill.gap}% from benchmark` : 'Benchmark satisfied'}
                      </span>
                      {skill.gap > 0 && (
                        <Link to="/roadmap" className="text-cyan-400 hover:underline font-semibold text-[11px]">
                          View Roadmap Task →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
