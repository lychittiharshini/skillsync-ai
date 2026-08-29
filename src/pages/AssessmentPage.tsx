import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  Sparkles, 
  RotateCcw, 
  CheckSquare, 
  Brain, 
  ChevronRight, 
  Target,
  FileCode,
  Briefcase,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { AssessmentPrep, AssessmentQuestion, AssessmentSubmissionResult, Career } from '../types';

export const AssessmentPage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [phase, setPhase] = useState<'prep' | 'test' | 'results' | 'review'>('prep');
  const [prepInfo, setPrepInfo] = useState<AssessmentPrep | null>(null);
  const [careers, setCareers] = useState<Career[]>([]);
  const [selectedCareerId, setSelectedCareerId] = useState<string>(user?.targetCareerId || 'career_swe');

  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<AssessmentSubmissionResult | null>(null);
  const [detailedReview, setDetailedReview] = useState<any>(null);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(15 * 60);

  // Load Prep details and careers list
  useEffect(() => {
    const fetchInit = async () => {
      try {
        const [cList, prep] = await Promise.all([
          apiClient.getCareers(),
          apiClient.startAssessment(selectedCareerId)
        ]);
        setCareers(cList);
        setPrepInfo(prep);
      } catch (err) {
        console.warn('Prep load issue:', err);
      }
    };

    fetchInit();
  }, [selectedCareerId]);

  // Exam Countdown Timer
  useEffect(() => {
    if (phase !== 'test') return;

    const timer = setInterval(() => {
      setTimeRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, questions, answers]);

  const handleStartExam = async () => {
    try {
      const data = await apiClient.getAssessmentQuestions(selectedCareerId);
      setQuestions(data.questions);
      setCurrentQIndex(0);
      setAnswers({});
      setTimeRemainingSeconds(data.questions.length * 60); // 1 min per question
      setPhase('test');
    } catch (err) {
      console.error('Failed to load questions:', err);
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    const currentQ = questions[currentQIndex];
    if (!currentQ) return;
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex
    }));
  };

  const handleSubmitExam = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const formattedAnswers: { questionId: string; selectedAnswer: number }[] = Object.entries(answers).map(([questionId, selectedAnswer]) => ({
        questionId,
        selectedAnswer: Number(selectedAnswer)
      }));

      // Include un-answered questions as -1
      for (const q of questions) {
        if (answers[q.id] === undefined) {
          formattedAnswers.push({ questionId: q.id, selectedAnswer: -1 });
        }
      }

      const res = await apiClient.submitAssessment({
        careerId: selectedCareerId,
        answers: formattedAnswers
      });

      setSubmissionResult(res);
      await refreshUser();
      setPhase('results');

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }
    } catch (err: any) {
      console.error('Submission failed:', err);
      setSubmitError(err?.response?.data?.error || 'Unable to connect to the assessment evaluation service. Please check your network and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoadDetailedReview = async () => {
    if (!submissionResult) return;
    try {
      const detail = await apiClient.getAssessmentDetail(submissionResult.assessmentId);
      setDetailedReview(detail);
      setPhase('review');
    } catch (err) {
      console.error('Could not load detailed review:', err);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const categorizedCareers = careers.reduce((acc, c) => {
    const cat = c.category || 'General Engineering';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(c);
    return acc;
  }, {} as Record<string, Career[]>);

  const currentQ = questions[currentQIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* 1. PREP / CONFIGURATION PHASE */}
      {phase === 'prep' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                  Diagnostic Exam
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                  Technical Skill Gap Assessment
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  15 high-signal scenario questions designed to calculate your empirical readiness and identify precise skill gaps.
                </p>
              </div>

              {/* Career Selector */}
              <div className="w-full sm:w-72">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Target Career Role (50+ Tracks):
                </label>
                <select
                  value={selectedCareerId}
                  onChange={(e) => setSelectedCareerId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-850 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer"
                >
                  {Object.entries(categorizedCareers).map(([category, items]) => (
                    <optgroup key={category} label={category} className="bg-slate-900 font-bold text-cyan-400">
                      {(items as Career[]).map((c: Career) => (
                        <option key={c.id} value={c.id} className="bg-slate-900 text-white font-normal">
                          {c.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>

            {prepInfo && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Total Questions</span>
                  </div>
                  <p className="text-2xl font-black text-white">{prepInfo.totalQuestions}</p>
                  <p className="text-[11px] text-slate-400">Scenario-based diagnostic questions</p>
                </div>

                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Estimated Time</span>
                  </div>
                  <p className="text-2xl font-black text-white">{prepInfo.estimatedMinutes} Mins</p>
                  <p className="text-[11px] text-slate-400">~1 minute per question</p>
                </div>

                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>Diagnostic Outcome</span>
                  </div>
                  <p className="text-lg font-bold text-white">Dynamic Roadmap</p>
                  <p className="text-[11px] text-slate-400">Generates targeted skill-gap milestones</p>
                </div>
              </div>
            )}

            {/* Skills Tested */}
            {prepInfo && (
              <div className="mt-6 pt-6 border-t border-slate-800">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Skills Benchmarked in this Assessment:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {prepInfo.skillsTested.map((s, i) => (
                    <span key={i} className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleStartExam}
                className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-105"
              >
                <span>Begin Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. LIVE TEST TAKING PHASE */}
      {phase === 'test' && currentQ && (
        <div className="space-y-6">
          {/* Top Bar: Progress, Timer, and Actions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-cyan-400 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 rounded-lg">
                Question {currentQIndex + 1} of {questions.length}
              </span>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                {answeredCount} of {questions.length} answered
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5 text-amber-400 bg-amber-500/15 border border-amber-500/30 px-3 py-1 rounded-lg font-mono font-bold text-xs">
                <Clock className="w-4 h-4" />
                <span>{formatTimer(timeRemainingSeconds)}</span>
              </div>

              <button
                onClick={handleSubmitExam}
                disabled={submitting}
                className="px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold rounded-lg shadow transition-all disabled:opacity-50 flex items-center space-x-1.5"
              >
                <span>{submitting ? 'Scoring...' : 'Submit Exam'}</span>
              </button>
            </div>
          </div>

          {submitError && (
            <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 flex items-center justify-between text-xs text-rose-300">
              <p>{submitError}</p>
              <button
                onClick={handleSubmitExam}
                disabled={submitting}
                className="ml-4 px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded font-bold transition-colors whitespace-nowrap"
              >
                Retry
              </button>
            </div>
          )}

          {/* Question Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Topic: {currentQ.skillId.replace('skill_', '').replace(/_/g, ' ').toUpperCase()}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                currentQ.difficulty === 'Easy' 
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : currentQ.difficulty === 'Medium'
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                  : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
              }`}>
                {currentQ.difficulty}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {currentQ.questionText}
            </h2>

            {/* Code Snippet if applicable */}
            {currentQ.codeSnippet && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
                <div className="flex items-center space-x-1.5 text-slate-500 text-[11px] mb-2 font-mono">
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Code Context</span>
                </div>
                <pre className="text-xs font-mono text-cyan-300 whitespace-pre">
                  {currentQ.codeSnippet}
                </pre>
              </div>
            )}

            {/* Options List */}
            <div className="space-y-3 pt-2">
              {currentQ.options.map((option, idx) => {
                const isSelected = answers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl text-left text-xs sm:text-sm font-medium transition-all duration-150 flex items-start space-x-3 border ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-500 text-white shadow-md shadow-cyan-500/10'
                        : 'bg-slate-850/80 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600 text-slate-300'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-cyan-500 text-white'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 mt-0.5 leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Bottom Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-800">
              <button
                onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                disabled={currentQIndex === 0}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold rounded-xl flex items-center space-x-1.5 disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {currentQIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 shadow"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitExam}
                  disabled={submitting}
                  className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow transition-all disabled:opacity-50"
                >
                  {submitting ? 'Scoring Answers...' : 'Finish & Submit Assessment'}
                </button>
              )}
            </div>
          </div>

          {/* Quick Jump Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap gap-2 justify-center">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = currentQIndex === idx;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQIndex(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-cyan-500 text-white ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900'
                      : isAnswered
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. RESULTS & SCORING SUMMARY PHASE */}
      {phase === 'results' && submissionResult && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Score Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center space-y-6">
            <div className="max-w-md mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                Assessment Completed
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight pt-2">
                Diagnostic Results & Skill Gap Analysis
              </h1>
              <p className="text-xs text-slate-400">
                Target Role: <strong className="text-cyan-300">{submissionResult.assessment.careerName}</strong>
              </p>
            </div>

            {/* Score Ring & Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <p className="text-xs font-medium text-slate-400">Overall Score</p>
                <div className="text-4xl font-black text-cyan-400 my-1">
                  {submissionResult.assessment.overallScore}%
                </div>
                <p className="text-[11px] text-slate-500">
                  {submissionResult.assessment.correctAnswers} of {submissionResult.assessment.totalQuestions} correct
                </p>
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <p className="text-xs font-medium text-slate-400">Career Readiness</p>
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 my-1">
                  {submissionResult.assessment.careerReadiness}%
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                  Target: 80% Benchmark
                </span>
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <p className="text-xs font-medium text-slate-400">Critical Skill Gaps</p>
                <div className="text-4xl font-black text-rose-400 my-1">
                  {submissionResult.weakestSkills.length}
                </div>
                <p className="text-[11px] text-slate-500">Action items added to roadmap</p>
              </div>
            </div>

            {/* Actions CTA */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/roadmap"
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center space-x-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>View Generated Roadmap</span>
              </Link>

              <button
                onClick={handleLoadDetailedReview}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-xl flex items-center space-x-2"
              >
                <span>Review Question Explanations</span>
              </button>

              <Link
                to="/chat"
                className="px-5 py-3 bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-bold rounded-xl flex items-center space-x-2 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>Consult AI Career Advisor</span>
              </Link>
            </div>
          </div>

          {/* Skill Breakdown Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span>Skill-by-Skill Diagnostic Breakdown</span>
            </h2>

            <div className="space-y-4">
              {submissionResult.skillScores.map((s) => (
                <div key={s.skillId} className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-200">{s.skillName}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        s.status === 'Strong'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : s.status === 'Developing'
                          ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 text-xs">
                      <span className="text-slate-400">Gap: <strong className="text-rose-400">-{s.gap}%</strong></span>
                      <span className="font-bold text-slate-200">{s.userScore}% / {s.targetScore}%</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${
                        s.status === 'Strong' ? 'bg-emerald-500' : s.status === 'Developing' ? 'bg-cyan-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${s.userScore}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. DETAILED REVIEW & EXPLANATIONS PHASE */}
      {phase === 'review' && detailedReview && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl">
            <div>
              <h2 className="text-lg font-bold text-white">Diagnostic Question Review</h2>
              <p className="text-xs text-slate-400">
                Detailed answer breakdowns and senior engineering rationales
              </p>
            </div>
            <button
              onClick={() => setPhase('results')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
            >
              Back to Summary
            </button>
          </div>

          <div className="space-y-4">
            {detailedReview.answers.map((ans: any, idx: number) => (
              <div 
                key={ans.questionId}
                className={`p-6 rounded-2xl border ${
                  ans.isCorrect
                    ? 'bg-emerald-950/10 border-emerald-800/40'
                    : 'bg-rose-950/10 border-rose-800/40'
                } space-y-4`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400">Question #{idx + 1}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    ans.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {ans.isCorrect ? 'Correct (+1)' : 'Incorrect (0)'}
                  </span>
                </div>

                <p className="text-sm font-bold text-white leading-relaxed">
                  {ans.questionText}
                </p>

                <div className="space-y-2">
                  {ans.options.map((opt: string, optIdx: number) => {
                    const isUserChoice = ans.selectedAnswer === optIdx;
                    const isCorrectChoice = ans.correctAnswer === optIdx;
                    return (
                      <div 
                        key={optIdx}
                        className={`p-3 rounded-xl text-xs font-medium border flex items-center justify-between ${
                          isCorrectChoice
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                            : isUserChoice
                            ? 'bg-rose-500/15 border-rose-500/50 text-rose-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        {isCorrectChoice && <span className="text-[10px] font-bold text-emerald-400">Correct Answer</span>}
                        {isUserChoice && !isCorrectChoice && <span className="text-[10px] font-bold text-rose-400">Your Selection</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-1">
                  <p className="font-bold text-cyan-400">Explanation & Engineering Rationale:</p>
                  <p className="text-slate-300 leading-relaxed">{ans.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
