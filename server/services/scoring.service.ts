import { db, AssessmentAnswerRecord, SkillScoreRecord } from '../db/index.js';
import { SeedQuestion } from '../db/seedData.js';

export interface UserSubmittedAnswer {
  questionId: string;
  selectedAnswer: number;
}

export interface CalculatedSkillResult {
  skillId: string;
  skillName: string;
  totalQuestions: number;
  correctCount: number;
  userScore: number; // 0 - 100%
  targetScore: number; // default 80%
  gap: number; // max(0, target - score)
  status: 'Strong' | 'Developing' | 'Needs Improvement';
}

export interface AssessmentScoringResult {
  totalQuestions: number;
  correctAnswers: number;
  overallScore: number;
  careerReadiness: number;
  skillScores: CalculatedSkillResult[];
  strongestSkills: CalculatedSkillResult[];
  weakestSkills: CalculatedSkillResult[];
  topSkillGaps: CalculatedSkillResult[];
  previousScore?: number;
  improvement?: number;
}

export class ScoringService {
  /**
   * Deterministically calculates assessment score and skill gaps from actual user submitted answers.
   */
  static calculateAssessmentScores(
    careerQuestions: SeedQuestion[],
    userAnswers: UserSubmittedAnswer[],
    previousAssessments?: { overallScore: number }[]
  ): AssessmentScoringResult {
    const questionMap = new Map<string, SeedQuestion>();
    for (const q of careerQuestions) {
      questionMap.set(q.id, q);
    }

    let correctAnswersCount = 0;
    const skillMap = new Map<string, { skillName: string; total: number; correct: number; target: number }>();

    const processedAnswers: {
      questionId: string;
      selectedAnswer: number;
      isCorrect: boolean;
      skillId: string;
      skillName: string;
    }[] = [];

    // Evaluate each question answer
    for (const ans of userAnswers) {
      const q = questionMap.get(ans.questionId);
      if (!q) continue;

      const isCorrect = q.correctAnswer === ans.selectedAnswer;
      if (isCorrect) {
        correctAnswersCount++;
      }

      // Skill aggregation
      const existing = skillMap.get(q.skillId) || {
        skillName: q.skillId.replace('skill_', '').replace(/_/g, ' ').toUpperCase(),
        total: 0,
        correct: 0,
        target: 80
      };

      existing.total += 1;
      if (isCorrect) {
        existing.correct += 1;
      }
      skillMap.set(q.skillId, existing);

      processedAnswers.push({
        questionId: q.id,
        selectedAnswer: ans.selectedAnswer,
        isCorrect,
        skillId: q.skillId,
        skillName: existing.skillName
      });
    }

    const totalQuestions = userAnswers.length > 0 ? userAnswers.length : careerQuestions.length;
    const overallScore = totalQuestions > 0 ? Math.round((correctAnswersCount / totalQuestions) * 100) : 0;

    // Calculate individual skill statistics
    const calculatedSkills: CalculatedSkillResult[] = [];
    for (const [skillId, stat] of skillMap.entries()) {
      const score = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const gap = Math.max(0, stat.target - score);
      
      let status: 'Strong' | 'Developing' | 'Needs Improvement' = 'Needs Improvement';
      if (score >= 80) {
        status = 'Strong';
      } else if (score >= 60) {
        status = 'Developing';
      }

      calculatedSkills.push({
        skillId,
        skillName: stat.skillName,
        totalQuestions: stat.total,
        correctCount: stat.correct,
        userScore: score,
        targetScore: stat.target,
        gap,
        status
      });
    }

    // Sort skills by gap descending to find biggest gaps (weakest)
    const sortedByGap = [...calculatedSkills].sort((a, b) => b.gap - a.gap);
    const sortedByScoreDesc = [...calculatedSkills].sort((a, b) => b.userScore - a.userScore);

    const strongestSkills = sortedByScoreDesc.filter(s => s.status === 'Strong' || s.userScore >= 70);
    const weakestSkills = sortedByGap.filter(s => s.gap > 0 || s.status === 'Needs Improvement');
    const topSkillGaps = sortedByGap.slice(0, 3);

    // Career readiness calculation (weighted by skill coverage)
    const careerReadiness = overallScore;

    // Calculate delta improvement from previous latest assessment if any
    let previousScore: number | undefined;
    let improvement: number | undefined;

    if (previousAssessments && previousAssessments.length > 0) {
      previousScore = previousAssessments[0].overallScore;
      improvement = Math.round((overallScore - previousScore) * 10) / 10;
    }

    return {
      totalQuestions,
      correctAnswers: correctAnswersCount,
      overallScore,
      careerReadiness,
      skillScores: calculatedSkills,
      strongestSkills,
      weakestSkills,
      topSkillGaps,
      previousScore,
      improvement
    };
  }
}
