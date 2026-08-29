export interface User {
  id: string;
  email: string;
  fullName: string;
  targetCareerId: string;
  targetCareerName: string;
  hasCompletedAssessment?: boolean;
  assessmentCount?: number;
}

export interface CareerSkill {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  targetScore: number;
}

export interface Career {
  id: string;
  name: string;
  slug: string;
  category?: string;
  description: string;
  icon: string;
  skills: CareerSkill[];
}

export interface AssessmentQuestion {
  id: string;
  skillId: string;
  questionText: string;
  codeSnippet?: string;
  options: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface AssessmentPrep {
  careerId: string;
  careerName: string;
  description: string;
  totalQuestions: number;
  estimatedMinutes: number;
  skillsTested: string[];
  difficultyDistribution: {
    easy: number;
    medium: number;
    hard: number;
  };
}

export interface SkillScore {
  id?: string;
  skillId: string;
  skillName: string;
  userScore: number;
  targetScore: number;
  gap: number;
  status: 'Strong' | 'Developing' | 'Needs Improvement';
}

export interface AssessmentSubmissionResult {
  message: string;
  assessmentId: string;
  assessment: {
    id: string;
    careerName: string;
    totalQuestions: number;
    correctAnswers: number;
    overallScore: number;
    careerReadiness: number;
    previousScore?: number;
    improvement?: number;
    completedAt: string;
  };
  skillScores: SkillScore[];
  strongestSkills: SkillScore[];
  weakestSkills: SkillScore[];
  topSkillGaps: SkillScore[];
  roadmapId: string;
}

export interface AssessmentHistoryItem {
  id: string;
  careerId: string;
  careerName: string;
  totalQuestions: number;
  correctAnswers: number;
  overallScore: number;
  careerReadiness: number;
  improvement: number;
  completedAt: string;
}

export interface RoadmapTask {
  id: string;
  roadmapId: string;
  userId: string;
  title: string;
  description: string;
  skillId: string;
  skillName: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'PENDING' | 'COMPLETED';
  completionPercentage: number;
  order: number;
  createdAt: string;
  completedAt?: string;
}

export interface Roadmap {
  id: string;
  userId: string;
  careerId: string;
  assessmentId?: string;
  totalTasks: number;
  completedTasks: number;
  progressPercentage: number;
  tasks: RoadmapTask[];
  createdAt: string;
  updatedAt: string;
}

export interface ProgressSummary {
  user: {
    fullName: string;
    email: string;
    targetCareerId: string;
  };
  assessmentCount: number;
  latestScore: number | null;
  careerReadiness: number | null;
  roadmapCompletionPercentage: number;
  totalRoadmapTasks: number;
  completedRoadmapTasks: number;
  masteredSkillsCount: number;
  totalSkillsCount: number;
  assessmentHistory: {
    id: string;
    careerName: string;
    score: number;
    readiness: number;
    completedAt: string;
  }[];
}

export interface AIAnalysis {
  executiveSummary: string;
  strengths: {
    skill: string;
    highlight: string;
    competitiveAdvantage: string;
  }[];
  weaknesses: {
    skill: string;
    gapPercentage: number;
    rootCause: string;
    businessImpact: string;
  }[];
  whyTheseSkillsMatter: string;
  recommendedFocusAreas: {
    area: string;
    priority: 'Critical' | 'High' | 'Medium';
    reason: string;
  }[];
  suggestedLearningOrder: {
    stepNumber: number;
    title: string;
    timeframe: string;
    keyDeliverable: string;
  }[];
  practicalImprovementTips: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}
