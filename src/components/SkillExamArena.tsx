import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  RotateCcw, 
  HelpCircle, 
  BookOpen, 
  ShieldCheck, 
  Play, 
  ChevronRight,
  Code,
  Check,
  Share2,
  TrendingUp,
  BrainCircuit,
  FileCheck,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  AnalysisResult, 
  SkillExam, 
  ExamQuestion, 
  ExamEvaluationResult, 
  UserAccount,
  VerifiedSkillBadge 
} from '../types';

interface SkillExamArenaProps {
  currentResult: AnalysisResult | null;
  currentUser: UserAccount | null;
  onSkillCalibrated: (category: string, newScore: number, skillName: string, examScore: number) => void;
  onOpenDeepDive: (skillName: string) => void;
  initialSkillToTest?: string | null;
}

export const SkillExamArena: React.FC<SkillExamArenaProps> = ({
  currentResult,
  currentUser,
  onSkillCalibrated,
  onOpenDeepDive,
  initialSkillToTest
}) => {
  // Available skills to test: derived from analysis or defaults
  const [selectedSkill, setSelectedSkill] = useState<string>(initialSkillToTest || 'PostgreSQL Query Optimization');
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  
  // Exam Execution States
  const [exam, setExam] = useState<SkillExam | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isLoadingExam, setIsLoadingExam] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [examResult, setExamResult] = useState<ExamEvaluationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Timer State (seconds)
  const [timeLeft, setTimeLeft] = useState<number>(600);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [hasCalibrated, setHasCalibrated] = useState<boolean>(false);

  // Collect candidate's detected skills from analysis
  const detectedSkills = React.useMemo(() => {
    if (!currentResult) return ['PostgreSQL Query Optimization', 'Distributed Caching (Redis)', 'System Design & Scalability', 'TypeScript & Concurrency', 'Kafka Event Streaming'];
    
    const missing = currentResult.skillsBreakdown.missingCriticalSkills.map(s => s.name);
    const partial = currentResult.skillsBreakdown.partialSkills.map(s => s.name);
    const matched = currentResult.skillsBreakdown.matchedSkills.map(s => s.name);
    
    const combined = Array.from(new Set([...missing, ...partial, ...matched]));
    return combined.length > 0 ? combined : ['PostgreSQL Query Optimization', 'Distributed Caching (Redis)', 'Kafka Event Streaming'];
  }, [currentResult]);

  // Handle initialSkillToTest change
  useEffect(() => {
    if (initialSkillToTest) {
      setSelectedSkill(initialSkillToTest);
    }
  }, [initialSkillToTest]);

  // Timer Countdown Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeft > 0 && !examResult) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, examResult]);

  // Start Diagnostic Exam
  const handleStartExam = async (skillToRun: string) => {
    setIsLoadingExam(true);
    setErrorMsg(null);
    setExamResult(null);
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setHasCalibrated(false);

    try {
      const targetRole = currentResult?.targetRole || 'Senior Software Engineer';
      const seniorityLevel = currentResult?.seniorityLevel || 'Senior (L5)';

      const res = await fetch('/api/generate-skill-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillName: skillToRun,
          category: 'Engineering Architecture',
          targetRole,
          seniorityLevel,
          questionCount: 5
        })
      });

      if (!res.ok) {
        throw new Error('Failed to generate exam questions.');
      }

      const data: SkillExam = await res.json();
      setExam(data);
      setTimeLeft((data.timeLimitMinutes || 10) * 60);
      setIsTimerRunning(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error loading exam.');
    } finally {
      setIsLoadingExam(false);
    }
  };

  // Select option handler
  const handleSelectOption = (questionId: string, optionId: string) => {
    if (examResult) return; // locked if finished
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  // Submit Exam
  const handleSubmitExam = async () => {
    if (!exam) return;
    setIsSubmitting(true);
    setIsTimerRunning(false);
    setErrorMsg(null);

    const timeSpent = (exam.timeLimitMinutes * 60) - timeLeft;

    try {
      const res = await fetch('/api/evaluate-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examId: exam.id,
          skillName: exam.skillName,
          category: exam.category,
          answers: userAnswers,
          questions: exam.questions,
          timeSpentSeconds: timeSpent
        })
      });

      if (!res.ok) {
        throw new Error('Failed to evaluate exam.');
      }

      const result: ExamEvaluationResult = await res.json();
      setExamResult(result);

      if (result.passed) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error submitting exam.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = () => {
    handleSubmitExam();
  };

  // Calibrate candidate score on radar / skills matrix
  const handleApplyCalibration = () => {
    if (!examResult || !exam) return;
    const category = examResult.calibratedRadarDelta.category || 'System Design & Distributed Arch';
    onSkillCalibrated(category, examResult.score, exam.skillName, examResult.score);
    setHasCalibrated(true);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // VIEW 1: Launch Exam Lobby / Selector
  if (!exam) {
    return (
      <div className="space-y-8 animate-fadeIn" id="skill-exam-arena">
        
        {/* Banner Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white border border-indigo-900/50 shadow-lg">
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
              <BrainCircuit className="h-4 w-4 text-indigo-400" />
              Empirical Knowledge Verification Arena
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Validate Your Real Technical Depth
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Move beyond static resume claims. Take targeted 5-question scenario diagnostic exams designed by Tier-1 Principal Bar Raisers to verify your concurrency, system architecture, and failure-mode mastery.
            </p>
          </div>
        </div>

        {/* Skill Selection Cards */}
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Select a Skill to Diagnose
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Benchmark your knowledge against Senior / Staff hiring standards.
              </p>
            </div>
          </div>

          {/* Preset Gaps from Resume */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {detectedSkills.map((skill, idx) => {
              const isSelected = selectedSkill === skill;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedSkill(skill)}
                  className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-500 shadow-sm ring-1 ring-indigo-500 dark:bg-indigo-950/40 dark:border-indigo-500'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {skill}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    <span>5 Scenario Questions</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Custom Skill Input */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Or test another specific skill / technology:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customSkillInput}
                onChange={(e) => {
                  setCustomSkillInput(e.target.value);
                  setSelectedSkill(e.target.value);
                }}
                placeholder="e.g., Go Goroutines & Mutexes, Redis Cluster Resharding, Kubernetes Ingress Controller"
                className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
              <button
                onClick={() => {
                  if (customSkillInput.trim()) setSelectedSkill(customSkillInput.trim());
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 transition-colors"
              >
                Set Skill
              </button>
            </div>
          </div>

          {/* Launch Exam CTA */}
          <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-4 w-4 text-slate-400" />
              <span>Format: 5 Real-World Questions • 10 Minutes Limit • Pass Mark: 70%</span>
            </div>
            
            <button
              onClick={() => handleStartExam(selectedSkill)}
              disabled={isLoadingExam || !selectedSkill}
              className="px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-md shadow-indigo-500/20 active:scale-[0.99] disabled:opacity-50 transition-all flex items-center gap-2"
            >
              {isLoadingExam ? (
                <>
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Synthesizing Exam Scenarios...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-white" />
                  <span>Start Diagnostic for "{selectedSkill}"</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    );
  }

  // Active Question
  const activeQuestion: ExamQuestion | undefined = exam.questions[currentQuestionIndex];
  const totalQuestions = exam.questions.length;
  const answeredCount = Object.keys(userAnswers).length;

  return (
    <div className="space-y-6 animate-fadeIn" id="active-skill-exam-view">
      
      {/* Top Test Header & Timer Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm font-bold text-sm">
            Q{currentQuestionIndex + 1}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {exam.skillName} Diagnostic
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                {activeQuestion?.difficulty || 'Advanced'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Question {currentQuestionIndex + 1} of {totalQuestions} • {answeredCount} answered
            </p>
          </div>
        </div>

        {/* Timer & Finish actions */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold ${
            timeLeft < 120 
              ? 'bg-rose-50 border-rose-200 text-rose-600 animate-pulse dark:bg-rose-950/40 dark:border-rose-900' 
              : 'bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
          }`}>
            <Clock className="h-4 w-4" />
            <span>{formatTimer(timeLeft)}</span>
          </div>

          {!examResult ? (
            <button
              onClick={handleSubmitExam}
              disabled={isSubmitting}
              className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Evaluating...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Submit Exam</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => setExam(null)}
              className="px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Exit to Lobby
            </button>
          )}
        </div>
      </div>

      {/* Question Navigation Palette */}
      <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 overflow-x-auto">
        {exam.questions.map((q, idx) => {
          const isCurrent = currentQuestionIndex === idx;
          const isAnswered = !!userAnswers[q.id];
          const review = examResult?.questionReview?.find(r => r.questionId === q.id);

          return (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIndex(idx)}
              className={`flex-1 min-w-[50px] py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                isCurrent 
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : review 
                    ? review.isCorrect 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    : isAnswered 
                      ? 'bg-white text-slate-900 border border-slate-300 dark:bg-slate-700 dark:text-white'
                      : 'bg-transparent text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700'
              }`}
            >
              <span>Q{idx + 1}</span>
              {review ? (
                review.isCorrect ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />
              ) : isAnswered ? (
                <Check className="h-3 w-3" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Main Question & Option Card */}
      {activeQuestion && (
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-6">
          
          {/* Question Prompt */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {activeQuestion.questionType.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400">
                Topic: {activeQuestion.skillTopic}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {activeQuestion.prompt}
            </h4>
          </div>

          {/* Optional Code Snippet */}
          {activeQuestion.codeSnippet && (
            <div className="relative rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Code className="h-3.5 w-3.5 text-slate-400" />
                  {activeQuestion.codeLanguage || 'code'}
                </span>
                <button
                  onClick={() => handleCopyCode(activeQuestion.codeSnippet || '')}
                  className="hover:text-white transition-colors"
                >
                  {copiedCode ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <pre className="leading-relaxed whitespace-pre-wrap">{activeQuestion.codeSnippet}</pre>
            </div>
          )}

          {/* Multiple Choice Options */}
          <div className="space-y-3">
            {activeQuestion.options.map((opt) => {
              const isSelected = userAnswers[activeQuestion.id] === opt.id;
              const review = examResult?.questionReview?.find(r => r.questionId === activeQuestion.id);
              const isCorrectOpt = examResult && activeQuestion.correctOptionId === opt.id;
              const isWrongSelection = examResult && isSelected && !isCorrectOpt;

              let cardStyle = 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:bg-slate-800/40 dark:border-slate-700';

              if (examResult) {
                if (isCorrectOpt) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 dark:bg-emerald-950/40 dark:border-emerald-500 text-emerald-900 dark:text-emerald-100';
                } else if (isWrongSelection) {
                  cardStyle = 'bg-rose-50 border-rose-500 dark:bg-rose-950/40 dark:border-rose-500 text-rose-900 dark:text-rose-100';
                } else {
                  cardStyle = 'opacity-60 bg-slate-50 border-slate-200 dark:bg-slate-800/20 dark:border-slate-800';
                }
              } else if (isSelected) {
                cardStyle = 'bg-indigo-50/90 border-indigo-600 ring-2 ring-indigo-500/20 dark:bg-indigo-950/50 dark:border-indigo-500';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!!examResult}
                  onClick={() => handleSelectOption(activeQuestion.id, opt.id)}
                  className={`w-full p-4 rounded-xl text-left border transition-all flex items-start gap-3.5 ${cardStyle}`}
                >
                  <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                  }`}>
                    {opt.id.split('_')[1]?.toUpperCase() || '•'}
                  </div>
                  <div className="flex-1 text-xs sm:text-sm font-medium leading-relaxed">
                    {opt.text}
                  </div>
                  {examResult && isCorrectOpt && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  )}
                  {examResult && isWrongSelection && (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Answer Review & Deep Technical Rationale (Shown after submission) */}
          {examResult && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-850 dark:border-slate-700 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Principal Engineer Architectural Takeaway
                </span>
                <button
                  onClick={() => onOpenDeepDive(activeQuestion.skillTopic)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 flex items-center gap-1"
                >
                  <span>Open Masterclass Brief</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">Explanation: </strong>
                {activeQuestion.explanation}
              </p>

              <div className="p-3 rounded-lg bg-indigo-50/70 border border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900/60 text-xs text-indigo-950 dark:text-indigo-200">
                <strong>Senior Bar-Raiser Rationale: </strong>
                {activeQuestion.seniorRationale}
              </div>
            </div>
          )}

          {/* Bottom Question Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Question
            </button>

            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.min(totalQuestions - 1, prev + 1))}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <span>Next Question</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              !examResult && (
                <button
                  onClick={handleSubmitExam}
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 active:scale-[0.99] transition-all flex items-center gap-1.5"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Finish & Score Diagnostic
                </button>
              )
            )}
          </div>

        </div>
      )}

      {/* Result Ceremony Banner (When evaluated) */}
      {examResult && (
        <div className="rounded-2xl bg-gradient-to-br from-white to-indigo-50/50 p-6 sm:p-8 border border-indigo-100 shadow-md dark:from-slate-900 dark:to-indigo-950/20 dark:border-indigo-900/50 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  examResult.passed 
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}>
                  {examResult.passed ? 'VERIFIED PASSED' : 'TARGETED UPSKILLING NEEDED'}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Grade Level: {examResult.gradeLevel}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                Diagnostic Score: {examResult.score}% ({examResult.correctAnswersCount}/{examResult.totalQuestions} Correct)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                {examResult.summaryFeedback}
              </p>
            </div>

            {/* Calibration Action */}
            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={handleApplyCalibration}
                disabled={hasCalibrated}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  hasCalibrated
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20 active:scale-[0.99]'
                }`}
              >
                {hasCalibrated ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Radar Calibrated!</span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="h-4 w-4" />
                    <span>Calibrate Competency Radar</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => setExam(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 transition-colors"
              >
                Test Another Skill
              </button>
            </div>
          </div>

          {/* Verified Badge Certificate Showcase */}
          {examResult.passed && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-900 to-violet-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-slate-900 font-bold shadow-md">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Verified Skill Badge Earned
                  </div>
                  <div className="text-sm font-extrabold text-white">
                    {exam.skillName} • {examResult.gradeLevel}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Empirically tested and certified for {currentResult?.targetRole || 'Senior Software Engineer'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono bg-white/10 px-2.5 py-1 rounded border border-white/20">
                  ID: VER-{Date.now().toString().slice(-6)}
                </span>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
