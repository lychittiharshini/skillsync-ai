export * from './types/index';

export interface CandidateProfile {
  name: string;
  inferredCurrentLevel: string;
  inferredPrimaryStack: string[];
  yearsOfExperience: number | string;
  summary: string;
}

export interface RadarMetric {
  category: string;
  candidateScore: number; // 0 - 100
  targetRoleRequirement: number; // 0 - 100
  importance: 'Critical' | 'High' | 'Medium';
}

export interface MatchedSkill {
  name: string;
  category: string;
  evidenceFromResume: string;
  strength: 'Strong' | 'Adequate';
}

export interface PartialSkill {
  name: string;
  category: string;
  currentLevel: string;
  expectedLevel: string;
  gapDescription: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface MissingSkill {
  name: string;
  category: string;
  whyItMatters: string;
  learningCurve: 'Quick Win' | 'Medium Effort' | 'Deep Dive';
  priority: 'Critical' | 'High' | 'Medium';
}

export interface ObsoleteSkill {
  name: string;
  suggestion: string;
}

export interface SkillsBreakdown {
  matchedSkills: MatchedSkill[];
  partialSkills: PartialSkill[];
  missingCriticalSkills: MissingSkill[];
  obsoleteOrLowImpactSkills: ObsoleteSkill[];
}

export interface LearningResource {
  title: string;
  type: 'Doc' | 'Book' | 'GitHub' | 'Course' | 'Interactive' | 'Article';
  url: string;
  isFree: boolean;
  keyTakeaway: string;
}

export interface MilestoneTask {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  skillsCovered: string[];
  resources: LearningResource[];
  handsOnChallenge: {
    title: string;
    description: string;
    deliverable: string;
  };
  isCompleted?: boolean;
}

export interface RoadmapPhase {
  phaseNumber: number;
  phaseTitle: string;
  durationWeeks: string;
  theme: string;
  targetOutcomes: string[];
  milestones: MilestoneTask[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  targetGapsSolved: string[];
  architectureOverview: string;
  recommendedTechStack: string[];
  keyFeaturesToBuild: string[];
  resumeBulletTemplate: string;
  difficulty: 'Intermediate' | 'Advanced' | 'Staff-Level';
}

export interface InterviewDrill {
  id: string;
  category: 'System Design' | 'Coding & Concurrency' | 'Architecture & Tradeoffs' | 'Behavioral & Leadership';
  question: string;
  difficulty: 'Medium' | 'Hard';
  targetedGap: string;
  hints: string[];
  evaluationCriteria: string[];
}

export interface ResumeEnhancement {
  originalWeakBullet?: string;
  improvedImpactBullet: string;
  keyGapAddressed: string;
  reasoning: string;
}

export interface MarketInsights {
  demandLevel: 'Very High' | 'High' | 'Moderate';
  estimatedSalaryRange: string;
  marketCompetitivenessSummary: string;
  keyIndustryTrends: string[];
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  targetRole: string;
  seniorityLevel: string;
  candidateProfile: CandidateProfile;
  overallMatchScore: number; // 0 - 100
  readinessStatus: 'Ready with minor polish' | 'Moderate bridge needed' | 'Significant upskilling required';
  marketInsights: MarketInsights;
  competencyRadar: RadarMetric[];
  skillsBreakdown: SkillsBreakdown;
  learningRoadmap: RoadmapPhase[];
  portfolioProjects: PortfolioProject[];
  interviewDrills: InterviewDrill[];
  resumeEnhancements: ResumeEnhancement[];
  personalizedExecutiveSummary: string;
}

export interface InterviewEvaluation {
  score: number; // 0 - 100
  verdict: 'Strong Hire' | 'Lean Hire' | 'Borderline' | 'Needs Practice';
  strengths: string[];
  criticalGapsIdentified: string[];
  idealStaffEngineerAnswer: string;
  keyTradeoffsMentionedVsMissed: {
    mentioned: string[];
    missed: string[];
  };
  suggestedFollowUpQuestions: string[];
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  currentRole: string;
  targetRole: string;
  experienceLevel: string;
  bio?: string;
  joinedAt: string;
  verifiedBadges: VerifiedSkillBadge[];
  examHistory: ExamResultSummary[];
}

export interface VerifiedSkillBadge {
  skillName: string;
  level: 'Proficient' | 'Advanced' | 'Master' | 'Staff-Level';
  score: number;
  dateEarned: string;
  examId: string;
  badgeColor: string;
}

export interface ExamResultSummary {
  id: string;
  skillName: string;
  category: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  verdict: string;
  completedAt: string;
  timeSpentSeconds: number;
}

export interface ExamQuestion {
  id: string;
  questionNumber: number;
  skillTopic: string;
  difficulty: 'Intermediate' | 'Advanced' | 'Staff/Architect';
  questionType: 'scenario' | 'code-debugging' | 'tradeoff-analysis' | 'architecture';
  prompt: string;
  codeSnippet?: string;
  codeLanguage?: string;
  options: {
    id: string;
    text: string;
    code?: string;
  }[];
  correctOptionId: string;
  explanation: string;
  seniorRationale: string;
  keyConcepts: string[];
}

export interface SkillExam {
  id: string;
  skillName: string;
  category: string;
  targetRole: string;
  seniorityLevel: string;
  timeLimitMinutes: number;
  totalQuestions: number;
  passingScore: number;
  questions: ExamQuestion[];
}

export interface ExamEvaluationResult {
  examId: string;
  skillName: string;
  score: number; // 0 - 100
  totalQuestions: number;
  correctAnswersCount: number;
  passed: boolean;
  gradeLevel: 'Novice' | 'Developing' | 'Competent' | 'Proficient' | 'Staff/Architect';
  summaryFeedback: string;
  strengthsObserved: string[];
  gapsIdentified: string[];
  calibratedRadarDelta: {
    category: string;
    newScore: number;
    delta: number;
  };
  questionReview: {
    questionId: string;
    questionPrompt: string;
    userSelectedOptionId: string;
    correctOptionId: string;
    isCorrect: boolean;
    explanation: string;
    seniorTakeaway: string;
  }[];
}

