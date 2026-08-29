import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Target, 
  Briefcase, 
  ArrowRight, 
  Brain, 
  Code, 
  ExternalLink,
  BookOpen,
  FolderGit2,
  Zap,
  TrendingUp
} from 'lucide-react';
import { apiClient } from '../lib/api';

export const ResumeAnalyzerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'text' | 'pdf'>('text');
  const [resumeText, setResumeText] = useState('');
  const [pdfBase64, setPdfBase64] = useState('');
  const [pdfFileName, setPdfFileName] = useState('');
  
  const [targetRole, setTargetRole] = useState('Senior Full-Stack Engineer');
  const [seniorityLevel, setSeniorityLevel] = useState('Senior (L5)');
  const [timeCommitment, setTimeCommitment] = useState('10-15 hours/week');
  
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('Please select a valid PDF document.');
      return;
    }

    setPdfFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setPdfBase64(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (activeTab === 'text' && !resumeText.trim()) {
      setError('Please paste your resume text to analyze.');
      return;
    }
    if (activeTab === 'pdf' && !pdfBase64) {
      setError('Please upload a resume PDF file.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await apiClient.analyzeResume({
        resumeType: activeTab,
        resumeText,
        pdfBase64,
        targetRole,
        seniorityLevel,
        timeCommitment
      });
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
            Resume Skill-Gap Analyser
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            AI Resume & Career Benchmark Evaluator
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Upload your resume in text or PDF format to compare against production hiring bars, identify missing critical skills, and generate tailored portfolio projects.
          </p>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        {/* Role and Seniority Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Target Engineering Role
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Senior Backend Engineer"
              className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Target Seniority Tier
            </label>
            <select
              value={seniorityLevel}
              onChange={(e) => setSeniorityLevel(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="Entry-Level (L3)">Entry-Level / Junior (L3)</option>
              <option value="Mid-Level (L4)">Mid-Level Engineer (L4)</option>
              <option value="Senior (L5)">Senior Engineer (L5)</option>
              <option value="Staff / Lead (L6)">Staff / Principal / Lead (L6)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Weekly Learning Commitment
            </label>
            <select
              value={timeCommitment}
              onChange={(e) => setTimeCommitment(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="5-10 hours/week">5-10 hours/week (Steady)</option>
              <option value="10-15 hours/week">10-15 hours/week (Recommended)</option>
              <option value="20+ hours/week">20+ hours/week (Sprint)</option>
            </select>
          </div>
        </div>

        {/* Tab Switcher: Text vs PDF */}
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('text')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center space-x-2 ${
              activeTab === 'text'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Paste Resume Text</span>
          </button>

          <button
            onClick={() => setActiveTab('pdf')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center space-x-2 ${
              activeTab === 'pdf'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload PDF File</span>
          </button>
        </div>

        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs">
            {error}
          </div>
        )}

        {/* Text Mode */}
        {activeTab === 'text' ? (
          <div>
            <textarea
              rows={8}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume markdown or plain text here (work history, tech stack, projects, education)..."
              className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs font-mono placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        ) : (
          /* PDF Upload Mode */
          <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500 rounded-2xl p-8 text-center transition-colors bg-slate-950/60">
            <Upload className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-200">
              {pdfFileName ? `Selected: ${pdfFileName}` : 'Drag and drop your PDF resume, or click to browse'}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Supports standard PDF exports (up to 20MB)</p>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileUpload}
              className="mt-4 text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700 cursor-pointer"
            />
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 flex items-center space-x-2 transition-all disabled:opacity-50 hover:scale-105"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? 'Evaluating Resume Against Bar...' : 'Run Skill-Gap Evaluation'}</span>
          </button>
        </div>
      </div>

      {/* Analysis Results View */}
      {analysisResult && (
        <div className="space-y-8 animate-fadeIn">
          {/* Top Score Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <span className="text-xs font-semibold text-slate-400">Match Readiness Score</span>
              <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                {analysisResult.overallMatchScore}%
              </p>
              <span className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {analysisResult.readinessStatus}
              </span>
            </div>

            <div className="sm:col-span-2 space-y-3">
              <h3 className="text-base font-bold text-white">
                Candidate Profile Assessment: {analysisResult.candidateProfile?.name || 'Software Engineer'}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {analysisResult.candidateProfile?.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {analysisResult.candidateProfile?.inferredPrimaryStack?.map((t: string, i: number) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Missing & Partial Skills Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matched Skills */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-emerald-400 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Verified Strengths</span>
              </h3>

              <div className="space-y-3">
                {analysisResult.skillsBreakdown?.matchedSkills?.map((s: any, idx: number) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                    <p className="text-xs font-bold text-white">{s.name}</p>
                    <p className="text-[11px] text-slate-400">Evidence: {s.evidenceFromResume}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Critical Skills */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-rose-400 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Critical Missing Skills</span>
              </h3>

              <div className="space-y-3">
                {analysisResult.skillsBreakdown?.missingCriticalSkills?.map((s: any, idx: number) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-bold text-white">{s.name}</p>
                      <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">
                        {s.priority}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">{s.whyItMatters}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Projects to Bridge Gaps */}
          {analysisResult.portfolioProjects && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <FolderGit2 className="w-5 h-5 text-cyan-400" />
                <span>Recommended Portfolio Projects to Bridge Gaps</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {analysisResult.portfolioProjects.map((p: any) => (
                  <div key={p.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{p.title}</span>
                        <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                          {p.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{p.tagline}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {p.recommendedTechStack?.map((t: string, i: number) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded font-mono">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-850">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Target Resume Impact Bullet:
                      </p>
                      <p className="text-xs font-mono text-emerald-300 bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-800/30">
                        {p.resumeBulletTemplate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume Bullet Refactors */}
          {analysisResult.resumeEnhancements && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span>Resume Bullet Upgrades (Before vs After)</span>
              </h3>

              <div className="space-y-4">
                {analysisResult.resumeEnhancements.map((b: any, idx: number) => (
                  <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
                        Original Weak Bullet:
                      </span>
                      <p className="text-xs text-slate-400 line-through mt-0.5">{b.originalWeakBullet}</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                        High-Impact Senior Refactor:
                      </span>
                      <p className="text-xs font-semibold text-emerald-300 mt-0.5">{b.improvedImpactBullet}</p>
                    </div>

                    <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-850">
                      <strong>Rationale:</strong> {b.reasoning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
