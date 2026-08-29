import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  Briefcase, 
  Layers, 
  Compass, 
  Award, 
  ArrowRight,
  ShieldAlert,
  Zap,
  Target
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer, 
  Tooltip,
  Legend
} from 'recharts';
import { AnalysisResult } from '../types';

interface OverviewDashboardProps {
  result: AnalysisResult;
  onNavigateTab: (tab: string) => void;
  onOpenDeepDive: (skillName: string) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  result,
  onNavigateTab,
  onOpenDeepDive
}) => {
  const {
    overallMatchScore,
    readinessStatus,
    targetRole,
    seniorityLevel,
    candidateProfile,
    marketInsights,
    competencyRadar,
    skillsBreakdown,
    learningRoadmap,
    portfolioProjects,
    interviewDrills,
    personalizedExecutiveSummary
  } = result;

  // Custom formatting for Radar chart data
  const radarChartData = competencyRadar.map((item) => ({
    category: item.category.length > 22 ? item.category.substring(0, 20) + '...' : item.category,
    fullName: item.category,
    Candidate: item.candidateScore,
    TargetRole: item.targetRoleRequirement,
    importance: item.importance
  }));

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800';
    if (score >= 60) return 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800';
    return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800';
  };

  const getStatusBadge = (status: string) => {
    if (status.includes('Ready')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {status}
        </span>
      );
    }
    if (status.includes('Moderate')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
          <Zap className="h-3.5 w-3.5" />
          {status}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
        <AlertTriangle className="h-3.5 w-3.5" />
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner Card: Score & Executive AI Brief */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Circular / Block Match Gauge */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-slate-50 to-indigo-50/40 dark:from-slate-850 dark:to-indigo-950/20 border border-slate-200/80 dark:border-slate-800 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Role Match Readiness
            </span>
            
            <div className="my-3 relative flex items-center justify-center">
              <div className={`flex h-28 w-28 items-center justify-center rounded-full border-4 ${getScoreColor(overallMatchScore)}`}>
                <div className="text-center">
                  <span className="text-4xl font-black tracking-tight">{overallMatchScore}%</span>
                  <span className="block text-[10px] font-semibold uppercase text-slate-400">Match Index</span>
                </div>
              </div>
            </div>

            <div className="mt-1">
              {getStatusBadge(readinessStatus)}
            </div>

            <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Target: <span className="font-semibold text-slate-900 dark:text-white">{targetRole}</span> ({seniorityLevel})
            </div>
          </div>

          {/* Candidate Profile Summary & Highlights */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{candidateProfile.name || 'Candidate'}</span>
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    • Inferred: {candidateProfile.inferredCurrentLevel} ({candidateProfile.yearsOfExperience})
                  </span>
                </h2>
              </div>
              
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400">Primary Core Stack:</span>
                <div className="flex flex-wrap gap-1">
                  {candidateProfile.inferredPrimaryStack.slice(0, 4).map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-850 p-4 border border-slate-200/60 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400 mb-1.5">
                <Compass className="h-4 w-4" />
                Strategic Career Advisory Brief
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {personalizedExecutiveSummary || candidateProfile.summary}
              </p>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <button
                onClick={() => onNavigateTab('matrix')}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-700 text-left transition group"
              >
                <div>
                  <span className="text-[10px] text-slate-500 block">Critical Gaps</span>
                  <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                    {skillsBreakdown.missingCriticalSkills.length} High-Pri
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onNavigateTab('roadmap')}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-700 text-left transition group"
              >
                <div>
                  <span className="text-[10px] text-slate-500 block">Action Roadmap</span>
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {learningRoadmap.length} Phases
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onNavigateTab('projects')}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-700 text-left transition group"
              >
                <div>
                  <span className="text-[10px] text-slate-500 block">Gap-Killer Projects</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {portfolioProjects.length} Blueprints
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onNavigateTab('drills')}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-700 text-left transition group"
              >
                <div>
                  <span className="text-[10px] text-slate-500 block">Interview Drills</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {interviewDrills.length} Scenarios
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Radar Competency Breakdown & Market Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Competency Radar Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Technical Competency Radar
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Direct benchmark of current resume evidence vs. expected {seniorityLevel} standard
              </p>
            </div>
            <span className="text-[11px] font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
              Score out of 100
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarChartData}>
                <PolarGrid stroke="#94a3b8" strokeDasharray="3 3" opacity={0.4} />
                <PolarAngleAxis 
                  dataKey="category" 
                  tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-800 text-xs">
                          <p className="font-bold text-slate-900 dark:text-white">{data.fullName}</p>
                          <p className="text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                            Your Profile: {data.Candidate}%
                          </p>
                          <p className="text-slate-500 dark:text-slate-400">
                            Target Requirement: {data.TargetRole}%
                          </p>
                          <span className="inline-block mt-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                            Priority: {data.importance}
                          </span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Radar 
                  name="Your Resume Evidence" 
                  dataKey="Candidate" 
                  stroke="#4f46e5" 
                  fill="#6366f1" 
                  fillOpacity={0.45} 
                />
                <Radar 
                  name={`Target: ${seniorityLevel}`} 
                  dataKey="TargetRole" 
                  stroke="#94a3b8" 
                  fill="#94a3b8" 
                  fillOpacity={0.15} 
                />
                <Legend 
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Value & Top Gap Priorities Card */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Market Insights */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Market Value & Compensation Potential
              </h3>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                  Target Band Estimate:
                </span>
                <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  {marketInsights.estimatedSalaryRange}
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1">
                Demand Level: <span className="font-bold">{marketInsights.demandLevel}</span> across modern tech hubs.
              </p>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {marketInsights.marketCompetitivenessSummary}
            </p>

            {marketInsights.keyIndustryTrends && marketInsights.keyIndustryTrends.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Key In-Demand Trends
                </span>
                <div className="space-y-1">
                  {marketInsights.keyIndustryTrends.map((trend, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
                      <span>{trend}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Top Priority Gaps Sneak Peek */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-amber-500" />
                Critical Missing Skills (Fast-Track)
              </h3>
              <button
                onClick={() => onNavigateTab('matrix')}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                View all ({skillsBreakdown.missingCriticalSkills.length})
              </button>
            </div>

            <div className="space-y-2">
              {skillsBreakdown.missingCriticalSkills.slice(0, 3).map((skill, i) => (
                <div 
                  key={i} 
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{skill.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-medium">
                        {skill.learningCurve}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {skill.whyItMatters}
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenDeepDive(skill.name)}
                    className="shrink-0 text-[11px] font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-950/60"
                  >
                    Deep Dive
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
