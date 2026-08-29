import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckSquare, 
  BarChart3, 
  Brain, 
  ChevronRight, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Play, 
  RotateCcw,
  Briefcase,
  MessageSquare,
  Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { ProgressSummary, SkillScore, Roadmap, Career } from '../types';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressSummary | null>(null);
  const [skillGaps, setSkillGaps] = useState<{
    hasData: boolean;
    overallReadiness: number | null;
    topSkillGaps: SkillScore[];
    strongestSkills: SkillScore[];
    weakestSkills: SkillScore[];
    allSkills?: SkillScore[];
  } | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [progData, gapData, rdmData, carData] = await Promise.all([
          apiClient.getProgress().catch(() => null),
          apiClient.getSkillGaps().catch(() => null),
          apiClient.getRoadmap().catch(() => ({ hasRoadmap: false, roadmap: null })),
          apiClient.getCareers().catch(() => [])
        ]);

        if (progData) setProgress(progData);
        if (gapData) setSkillGaps(gapData);
        if (rdmData && rdmData.roadmap) setRoadmap(rdmData.roadmap);
        if (carData) setCareers(carData);
      } catch (e) {
        console.warn('Dashboard data load issue:', e);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [user?.targetCareerId]);

  const hasAssessments = (progress?.assessmentCount || 0) > 0;
  const currentCareer = careers.find(c => c.id === user?.targetCareerId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Banner: Greeting & Target Career */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                ACTIVE BENCHMARK
              </span>
              <span className="text-slate-400 text-xs font-medium">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome, {user?.fullName || 'Candidate'}
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
              Targeting <span className="font-semibold text-cyan-300">{user?.targetCareerName || 'Software Developer'}</span>. Your diagnostic results, empirical skill gaps, and roadmap milestones are continuously tracked.
            </p>
          </div>

          {/* Target Career Quick Switch & Exam CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/assessment"
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{hasAssessments ? 'Retake Diagnostic Exam' : 'Take Diagnostic Exam'}</span>
            </Link>

            <Link
              to="/chat"
              className="px-4 py-2.5 bg-slate-800/90 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 hover:text-white text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Advisor Chat</span>
            </Link>

            <Link
              to="/profile"
              className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
            >
              <Target className="w-3.5 h-3.5 text-slate-400" />
              <span>Change Role</span>
            </Link>
          </div>
        </div>

        {/* Executive Professional KPI Metrics */}
        {hasAssessments && progress && (
          <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Career Readiness Score</p>
                <div className="flex items-baseline space-x-2">
                  <p className="text-xl font-black text-white tracking-tight">{progress.careerReadiness || 0}%</p>
                  <span className="text-[10px] font-bold text-cyan-400">Target: 80%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[11px] text-slate-400">Roadmap Completion</span>
                  <span className="text-blue-400 font-bold">{progress.roadmapCompletionPercentage}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progress.roadmapCompletionPercentage}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  {progress.completedRoadmapTasks} of {progress.totalRoadmapTasks} tasks closed
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Benchmarked Competencies</p>
                <p className="text-xl font-bold text-white tracking-tight">
                  {progress.masteredSkillsCount} / {progress.totalSkillsCount}
                </p>
                <p className="text-[10px] text-emerald-400 font-medium">Skills meeting or exceeding 80% bar</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Core Readiness or Realistic Empty State */}
      {!hasAssessments ? (
        /* Realistic Empty State for New Users */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-xl space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto shadow-lg shadow-cyan-500/10">
            <ShieldCheck className="w-8 h-8" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              No Diagnostic Assessment Completed Yet
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              To calculate your true Career Readiness score, identify your empirical skill gaps, and generate your personalized study roadmap for <strong className="text-cyan-300">{user?.targetCareerName || 'Software Developer'}</strong>, take your first 15-question diagnostic exam.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/assessment"
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start 15-Min Diagnostic Exam</span>
            </Link>

            <Link
              to="/chat"
              className="w-full sm:w-auto px-5 py-3 bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Consult AI Advisor</span>
            </Link>
          </div>

          {/* Preview of skills tested */}
          {currentCareer && (
            <div className="pt-8 border-t border-slate-800/80 max-w-3xl mx-auto">
              <p className="text-xs font-semibold text-slate-400 mb-3">
                Skills benchmarked for {currentCareer.name}:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {currentCareer.skills.map(s => (
                  <span key={s.id} className="text-xs px-3 py-1 bg-slate-800/90 border border-slate-700 rounded-lg text-slate-300 font-medium">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Real Calculated Dashboard with User's Data */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Readiness & Skill Gaps */}
          <div className="lg:col-span-2 space-y-8">
            {/* Career Readiness Score Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-cyan-400" />
                    <span>Career Readiness Index</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Calculated objectively from your latest diagnostic assessment submission
                  </p>
                </div>

                <Link
                  to="/assessment"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
                >
                  <span>Retake</span>
                  <RotateCcw className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                {/* Circular / Large Metric */}
                <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-2xl text-center space-y-2">
                  <p className="text-xs font-medium text-slate-400">Calculated Score</p>
                  <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    {progress?.careerReadiness || 0}%
                  </div>
                  <div className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {(progress?.careerReadiness || 0) >= 80 ? 'Market Ready' : (progress?.careerReadiness || 0) >= 60 ? 'Developing Bridge' : 'Upskilling Needed'}
                  </div>
                </div>

                {/* Benchmark Comparison Stats */}
                <div className="sm:col-span-2 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-300">Your Diagnostic Score</span>
                      <span className="font-bold text-cyan-400">{progress?.careerReadiness || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700"
                        style={{ width: `${progress?.careerReadiness || 0}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-400">Senior Industry Target Benchmark</span>
                      <span className="font-bold text-emerald-400">80%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {(progress?.careerReadiness || 0) >= 80 
                      ? 'Outstanding! Your diagnostic performance matches senior hiring bar requirements for this role.'
                      : `You have an identified ${80 - (progress?.careerReadiness || 0)}% readiness gap to reach the target benchmark of 80%. Follow your personalized roadmap below to bridge these gaps.`}
                  </p>
                </div>
              </div>
            </div>

            {/* Top 3 Skill Gaps Section */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                    <span>Top Priority Skill Gaps</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Highest leverage skills to improve based on your assessment answers
                  </p>
                </div>

                <Link
                  to="/skills"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
                >
                  <span>All Skills</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {skillGaps && skillGaps.topSkillGaps.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {skillGaps.topSkillGaps.map((gap, idx) => (
                    <div 
                      key={gap.skillId}
                      className="bg-slate-950/80 border border-slate-800 hover:border-slate-700 p-4 rounded-xl space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          Priority #{idx + 1}
                        </span>
                        <span className="text-xs font-bold text-rose-400">
                          -{gap.gap}% Gap
                        </span>
                      </div>

                      <p className="text-xs font-bold text-slate-200 line-clamp-1">
                        {gap.skillName}
                      </p>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Your Score: {gap.userScore}%</span>
                          <span>Target: {gap.targetScore}%</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-amber-500 h-full rounded-full"
                            style={{ width: `${gap.userScore}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">No major skill gaps detected!</p>
              )}
            </div>

            {/* Individual Skill Score Breakdown */}
            {skillGaps && skillGaps.allSkills && skillGaps.allSkills.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="text-lg font-bold text-white tracking-tight mb-4 flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  <span>Comprehensive Skill Profile</span>
                </h2>

                <div className="space-y-4">
                  {skillGaps.allSkills.map((s) => (
                    <div key={s.skillId} className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/60 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-slate-200">{s.skillName}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            s.status === 'Strong'
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                              : s.status === 'Developing'
                              ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                              : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                          }`}>
                            {s.status}
                          </span>
                        </div>
                        <span className="font-bold text-slate-300">{s.userScore}% / 80%</span>
                      </div>

                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            s.status === 'Strong' ? 'bg-emerald-500' : s.status === 'Developing' ? 'bg-cyan-500' : 'bg-rose-500'
                          }`}
                          style={{ width: `${s.userScore}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Roadmap Summary & AI Advisor & History */}
          <div className="space-y-8">
            {/* AI Advisor Chat Quick Launcher */}
            <div className="bg-gradient-to-br from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs">
                <MessageSquare className="w-4 h-4" />
                <span>AI PRINCIPAL MENTOR</span>
              </div>

              <h3 className="text-base font-bold text-white">
                Live Career Advisor & Mock Drills
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Practice technical interviews, discuss system trade-offs, and receive tailored gap-closing curriculums powered by Gemini 3.7 Flash.
              </p>

              <Link
                to="/chat"
                className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 shadow-md shadow-cyan-500/20 transition-all"
              >
                <span>Launch AI Career Chat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Dynamic Roadmap Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <CheckSquare className="w-4 h-4 text-cyan-400" />
                  <span>Personalized Roadmap</span>
                </h3>
                <Link to="/roadmap" className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center">
                  <span>Open</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {roadmap ? (
                <div className="space-y-3">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-400">Roadmap Progress</span>
                      <span className="text-cyan-400 font-bold">{roadmap.progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${roadmap.progressPercentage}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {roadmap.completedTasks} of {roadmap.totalTasks} gap-closing tasks completed
                    </p>
                  </div>

                  <div className="space-y-2">
                    {roadmap.tasks.slice(0, 3).map((task) => (
                      <div 
                        key={task.id} 
                        className={`p-3 rounded-lg border text-xs flex items-start space-x-2.5 ${
                          task.status === 'COMPLETED'
                            ? 'bg-emerald-950/20 border-emerald-800/40 text-slate-400'
                            : 'bg-slate-950 border-slate-800 text-slate-200'
                        }`}
                      >
                        {task.status === 'COMPLETED' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <div className="w-4 h-4 rounded border border-slate-600 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className={`font-semibold ${task.status === 'COMPLETED' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                            {task.title}
                          </p>
                          <span className="text-[10px] text-cyan-400 font-medium">{task.skillName}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/roadmap"
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-cyan-300 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>View All Action Items</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-slate-400">Complete an assessment to generate your roadmap.</p>
              )}
            </div>

            {/* Assessment History Timeline */}
            {progress && progress.assessmentHistory.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span>Assessment History</span>
                </h3>

                <div className="space-y-3">
                  {progress.assessmentHistory.map((hist, idx) => (
                    <div key={hist.id} className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs">
                      <div>
                        <p className="font-semibold text-slate-200">Attempt #{progress.assessmentHistory.length - idx}</p>
                        <p className="text-[10px] text-slate-500">{new Date(hist.completedAt).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-cyan-400 text-sm">{hist.score}%</span>
                        <p className="text-[10px] text-slate-400">Readiness: {hist.readiness}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
