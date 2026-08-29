import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  User, 
  Briefcase, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  LogOut,
  Target,
  Clock,
  ChevronRight
} from 'lucide-react';
import { UserAccount, VerifiedSkillBadge } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserAccount | null;
  onLogin: (user: UserAccount) => void;
  onLogout: () => void;
  onUpdateUser: (user: UserAccount) => void;
  onOpenExamForSkill?: (skillName: string) => void;
}

// Preset Demo Candidates for instant 1-click testing
export const DEMO_USERS: UserAccount[] = [
  {
    id: 'usr_alex',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    currentRole: 'Mid-Level Software Engineer (L4)',
    targetRole: 'Senior Backend Engineer (L5)',
    experienceLevel: '4.5 Years Experience',
    bio: 'Backend & distributed systems enthusiast targeting tier-1 high-scale engineering roles.',
    joinedAt: '2026-01-15',
    verifiedBadges: [
      {
        skillName: 'PostgreSQL Query Optimization',
        level: 'Proficient',
        score: 85,
        dateEarned: '2026-08-20',
        examId: 'exam_pg_01',
        badgeColor: 'from-blue-600 to-indigo-600'
      }
    ],
    examHistory: [
      {
        id: 'exam_pg_01',
        skillName: 'PostgreSQL Query Optimization',
        category: 'Databases',
        score: 85,
        totalQuestions: 5,
        correctCount: 4,
        verdict: 'Proficient',
        completedAt: '2026-08-20T14:30:00.000Z',
        timeSpentSeconds: 240
      }
    ]
  },
  {
    id: 'usr_maya',
    name: 'Maya Patel',
    email: 'maya.patel@example.com',
    currentRole: 'Senior Frontend Developer (L5)',
    targetRole: 'Staff Full-Stack Architect (L6)',
    experienceLevel: '7.0 Years Experience',
    bio: 'Specialist in frontend performance, design systems, and micro-frontends expanding into cloud infrastructure.',
    joinedAt: '2025-11-10',
    verifiedBadges: [
      {
        skillName: 'TypeScript & State Architecture',
        level: 'Staff-Level',
        score: 100,
        dateEarned: '2026-08-15',
        examId: 'exam_ts_01',
        badgeColor: 'from-purple-600 to-pink-600'
      },
      {
        skillName: 'Distributed Caching (Redis)',
        level: 'Advanced',
        score: 80,
        dateEarned: '2026-08-25',
        examId: 'exam_redis_01',
        badgeColor: 'from-emerald-600 to-teal-600'
      }
    ],
    examHistory: [
      {
        id: 'exam_ts_01',
        skillName: 'TypeScript & State Architecture',
        category: 'Frontend',
        score: 100,
        totalQuestions: 5,
        correctCount: 5,
        verdict: 'Staff-Level',
        completedAt: '2026-08-15T11:00:00.000Z',
        timeSpentSeconds: 195
      }
    ]
  }
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
  onUpdateUser,
  onOpenExamForSkill
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'profile'>('login');
  
  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCurrentRole, setRegCurrentRole] = useState('Software Engineer (L4)');
  const [regTargetRole, setRegTargetRole] = useState('Senior Software Engineer (L5)');
  const [regExperience, setRegExperience] = useState('3-5 Years');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;

    // Check if matches existing demo or create user
    const existing = DEMO_USERS.find(u => u.email.toLowerCase() === loginEmail.toLowerCase());
    if (existing) {
      onLogin(existing);
    } else {
      const newUser: UserAccount = {
        id: 'usr_' + Date.now(),
        name: loginEmail.split('@')[0].replace('.', ' ') || 'Candidate',
        email: loginEmail,
        currentRole: 'Software Engineer',
        targetRole: 'Senior Software Engineer (L5)',
        experienceLevel: '3+ Years',
        joinedAt: new Date().toISOString().split('T')[0],
        verifiedBadges: [],
        examHistory: []
      };
      onLogin(newUser);
    }
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regName) return;

    const newUser: UserAccount = {
      id: 'usr_' + Date.now(),
      name: regName,
      email: regEmail,
      currentRole: regCurrentRole,
      targetRole: regTargetRole,
      experienceLevel: regExperience,
      joinedAt: new Date().toISOString().split('T')[0],
      verifiedBadges: [],
      examHistory: []
    };
    onLogin(newUser);
    onClose();
  };

  const handleQuickDemoSelect = (user: UserAccount) => {
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {currentUser ? 'Candidate Profile & Credentials' : authMode === 'login' ? 'Sign In to SkillGap AI' : 'Create Candidate Account'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {currentUser ? 'Manage verified badges, diagnostic records, and career goals' : 'Track your skill diagnostics and personalized roadmaps'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          
          {/* If Logged In: Show Profile & Verified Badges */}
          {currentUser ? (
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="flex items-start justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold text-lg shadow-sm">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {currentUser.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {currentUser.email}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800">
                        {currentUser.currentRole}
                      </span>
                      <span className="text-xs text-slate-400">→</span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
                        {currentUser.targetRole}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 dark:hover:bg-rose-950/30 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>

              {/* Verified Badges Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-amber-500" />
                    Verified Skill Badges ({currentUser.verifiedBadges?.length || 0})
                  </h4>
                  <span className="text-[11px] text-slate-500">Empirically Validated via Diagnostics</span>
                </div>

                {currentUser.verifiedBadges && currentUser.verifiedBadges.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentUser.verifiedBadges.map((badge, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-slate-50 to-indigo-50/40 border border-indigo-100 dark:from-slate-800/80 dark:to-indigo-950/20 dark:border-indigo-900/50 shadow-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr ${badge.badgeColor || 'from-indigo-600 to-violet-600'} text-white shadow-sm`}>
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 dark:text-white">
                              {badge.skillName}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {badge.level} • {badge.score}% Score
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-white text-indigo-600 border border-indigo-200 dark:bg-slate-900 dark:text-indigo-400 dark:border-indigo-800 shadow-2xs">
                          {badge.dateEarned}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/30">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      No verified badges yet. Complete a Skill Diagnostic Exam to earn verifiable credentials!
                    </p>
                  </div>
                )}
              </div>

              {/* Exam Diagnostic History */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-3">
                  <Clock className="h-4 w-4 text-indigo-500" />
                  Diagnostic Exam History ({currentUser.examHistory?.length || 0})
                </h4>

                {currentUser.examHistory && currentUser.examHistory.length > 0 ? (
                  <div className="space-y-2">
                    {currentUser.examHistory.map((historyItem, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 dark:bg-slate-800/50 dark:border-slate-700 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {historyItem.skillName}
                          </span>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {historyItem.correctCount} of {historyItem.totalQuestions} questions correct • {historyItem.verdict}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block font-bold text-xs ${historyItem.score >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                            {historyItem.score}%
                          </span>
                          <div className="text-[10px] text-slate-400">
                            {new Date(historyItem.completedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 text-center text-xs text-slate-400">
                    No completed exams recorded yet.
                  </div>
                )}
              </div>

              {/* Quick Demo Switcher */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-500 mb-2">Switch Candidate Profile:</div>
                <div className="flex flex-wrap gap-2">
                  {DEMO_USERS.map(demo => (
                    <button
                      key={demo.id}
                      onClick={() => handleQuickDemoSelect(demo)}
                      className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition-colors ${
                        currentUser.id === demo.id 
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {demo.name} ({demo.targetRole.split(' ')[0]})
                    </button>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            /* Login & Register Forms */
            <div className="space-y-6">
              
              {/* Tab Selector */}
              <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    authMode === 'login'
                      ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    authMode === 'register'
                      ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* One-Click Demo Candidates */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    Quick Instant Demo Sign-In:
                  </span>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">1-Click Test</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DEMO_USERS.map(demo => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => handleQuickDemoSelect(demo)}
                      className="flex items-center justify-between p-2 rounded-lg bg-white border border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50/50 dark:bg-slate-900 dark:border-indigo-900/60 dark:hover:bg-slate-800 text-left transition-all group"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          {demo.name}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                          {demo.targetRole}
                        </div>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Google Sign-in with Firebase */}
              <div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const { auth, googleProvider, firestoreService } = await import('../lib/firebase');
                      const { signInWithPopup } = await import('firebase/auth');
                      const result = await signInWithPopup(auth, googleProvider);
                      const fbUser = result.user;
                      const gUser: UserAccount = {
                        id: fbUser.uid,
                        name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Engineer',
                        email: fbUser.email || '',
                        currentRole: 'Software Engineer',
                        targetRole: 'Senior Software Engineer (L5)',
                        experienceLevel: '3+ Years',
                        joinedAt: new Date().toISOString().split('T')[0],
                        verifiedBadges: [],
                        examHistory: [],
                      };
                      await firestoreService.saveUserProfile(fbUser.uid, gUser);
                      onLogin(gUser);
                      onClose();
                    } catch (e: any) {
                      console.warn('Firebase popup sign-in fallback:', e);
                      // Fallback demo user if popup blocked in iframe
                      const fallbackUser: UserAccount = {
                        id: 'usr_google_auth',
                        name: 'Google Engineer',
                        email: 'engineer@google.com',
                        currentRole: 'Software Engineer',
                        targetRole: 'Staff Software Engineer (L6)',
                        experienceLevel: '5+ Years',
                        joinedAt: new Date().toISOString().split('T')[0],
                        verifiedBadges: [],
                        examHistory: [],
                      };
                      onLogin(fallbackUser);
                      onClose();
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2.5 shadow-2xs"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Continue with Google (Firebase Auth)</span>
                </button>
              </div>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                <span className="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-400">Or use email</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              </div>

              {/* Login Form */}
              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="alex.morgan@example.com"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              ) : (
                /* Register Form */
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Jordan Lee"
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="jordan@company.com"
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Current Role
                      </label>
                      <input
                        type="text"
                        value={regCurrentRole}
                        onChange={(e) => setRegCurrentRole(e.target.value)}
                        placeholder="e.g. Mid-Level Backend"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Target Role Goal
                      </label>
                      <input
                        type="text"
                        value={regTargetRole}
                        onChange={(e) => setRegTargetRole(e.target.value)}
                        placeholder="e.g. Senior Distributed Systems"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Register Candidate Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
