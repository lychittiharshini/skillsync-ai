import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db/index.js';
import { requireAuth, generateToken, AuthRequest } from '../middleware/auth.middleware.js';
import { ScoringService } from '../services/scoring.service.js';
import { RoadmapService } from '../services/roadmap.service.js';
import { GeminiService } from '../services/gemini.service.js';

export const apiRouter = Router();

// ================= AUTHENTICATION ROUTES =================

/**
 * POST /api/auth/register
 * Validates input, hashes password with bcrypt, creates isolated user.
 */
apiRouter.post('/auth/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, password, confirmPassword, targetCareerId, customCareerName } = req.body;

    if (!fullName || !email || !password) {
      res.status(400).json({ error: 'Full name, email, and password are required.' });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    if (confirmPassword && password !== confirmPassword) {
      res.status(400).json({ error: 'Passwords do not match.' });
      return;
    }

    // Check for duplicate email
    const existing = db.findUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: 'An account with this email address already exists.' });
      return;
    }

    let selectedCareerId = targetCareerId || 'career_swe';

    // If user provided a custom career title
    if (targetCareerId === 'custom' && customCareerName && customCareerName.trim()) {
      const customCareer = db.createCustomCareer({ name: customCareerName.trim() });
      selectedCareerId = customCareer.id;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = db.createUser({
      email,
      fullName,
      passwordHash,
      targetCareerId: selectedCareerId
    });

    const token = generateToken(newUser);
    const career = db.getCareerById(newUser.targetCareerId);

    res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        targetCareerId: newUser.targetCareerId,
        targetCareerName: career?.name || 'Software Developer'
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error during registration.' });
  }
});

/**
 * POST /api/auth/login
 * Verifies credentials and issues JWT token.
 */
apiRouter.post('/auth/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const user = db.findUserByEmail(email);
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = generateToken(user);
    const career = db.getCareerById(user.targetCareerId);
    const assessments = db.getAssessmentsByUser(user.id);

    res.json({
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        targetCareerId: user.targetCareerId,
        targetCareerName: career?.name || 'Software Developer',
        assessmentCount: assessments.length,
        hasCompletedAssessment: assessments.length > 0
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during login.' });
  }
});

/**
 * POST /api/auth/google
 * Google Sign-in with Firebase Auth token synchronization.
 */
apiRouter.post('/auth/google', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, fullName, targetCareerId, customCareerName } = req.body;

    if (!email) {
      res.status(400).json({ error: 'Email is required for Google authentication.' });
      return;
    }

    let user = db.findUserByEmail(email);
    let selectedCareerId = targetCareerId || 'career_swe';

    if (targetCareerId === 'custom' && customCareerName && customCareerName.trim()) {
      const customCareer = db.createCustomCareer({ name: customCareerName.trim() });
      selectedCareerId = customCareer.id;
    }

    if (!user) {
      const defaultHash = await bcrypt.hash('FIREBASE_GOOGLE_AUTH_' + Date.now(), 10);
      user = db.createUser({
        email,
        fullName: fullName || email.split('@')[0] || 'Engineer',
        passwordHash: defaultHash,
        targetCareerId: selectedCareerId,
      });
    }

    const token = generateToken(user);
    const career = db.getCareerById(user.targetCareerId);
    const assessments = db.getAssessmentsByUser(user.id);

    res.json({
      message: 'Authenticated with Google successfully.',
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        targetCareerId: user.targetCareerId,
        targetCareerName: career?.name || 'Software Developer',
        assessmentCount: assessments.length,
        hasCompletedAssessment: assessments.length > 0,
      },
    });
  } catch (error) {
    console.error('Google auth sync error:', error);
    res.status(500).json({ error: 'Failed to authenticate with Google.' });
  }
});

/**
 * GET /api/auth/me
 * Protected - returns current user state.
 */
apiRouter.get('/auth/me', requireAuth, (req: AuthRequest, res: Response): void => {
  const user = db.findUserById(req.user!.userId);
  if (!user) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }

  const career = db.getCareerById(user.targetCareerId);
  const assessments = db.getAssessmentsByUser(user.id);

  res.json({
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    targetCareerId: user.targetCareerId,
    targetCareerName: career?.name || 'Software Developer',
    assessmentCount: assessments.length,
    hasCompletedAssessment: assessments.length > 0,
    latestAssessment: assessments[0] || null
  });
});

// ================= CAREER ROUTES =================

/**
 * GET /api/careers
 * Returns list of available career paths and their required skill profiles.
 */
apiRouter.get('/careers', (_req: Request, res: Response): void => {
  const careers = db.getCareers();
  res.json(careers);
});

/**
 * POST /api/careers/custom
 * Allows candidate to define their own custom career path.
 */
apiRouter.post('/careers/custom', requireAuth, (req: AuthRequest, res: Response): void => {
  try {
    const { name, category, description } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ error: 'Career title is required.' });
      return;
    }

    const customCareer = db.createCustomCareer({
      name: name.trim(),
      category: category || 'Custom Roles',
      description: description?.trim()
    });

    res.status(201).json(customCareer);
  } catch (error) {
    console.error('Custom career creation error:', error);
    res.status(500).json({ error: 'Failed to create custom career track.' });
  }
});

/**
 * GET /api/careers/:id
 * Returns a specific career by ID or slug.
 */
apiRouter.get('/careers/:id', (req: Request, res: Response): void => {
  const career = db.getCareerById(req.params.id);
  if (!career) {
    res.status(404).json({ error: 'Career path not found.' });
    return;
  }
  res.json(career);
});

// ================= ASSESSMENT ROUTES =================

/**
 * POST /api/assessment/start
 * Protected - initializes assessment prep info for the user's selected career.
 */
apiRouter.post('/assessment/start', requireAuth, (req: AuthRequest, res: Response): void => {
  const user = db.findUserById(req.user!.userId);
  if (!user) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }

  const careerId = req.body.careerId || user.targetCareerId;
  const career = db.getCareerById(careerId);
  if (!career) {
    res.status(404).json({ error: 'Career not found.' });
    return;
  }

  const questions = db.getQuestionsByCareer(career.id);

  res.json({
    careerId: career.id,
    careerName: career.name,
    description: career.description,
    totalQuestions: questions.length,
    estimatedMinutes: Math.max(10, Math.round(questions.length * 2.5)),
    skillsTested: career.skills.map(s => s.name),
    difficultyDistribution: {
      easy: questions.filter(q => q.difficulty === 'Easy').length,
      medium: questions.filter(q => q.difficulty === 'Medium').length,
      hard: questions.filter(q => q.difficulty === 'Hard').length
    }
  });
});

/**
 * GET /api/assessment/:careerId/questions
 * Protected - sends questions to candidate (without leaking correct answers or explanations).
 */
apiRouter.get('/assessment/:careerId/questions', requireAuth, (req: AuthRequest, res: Response): void => {
  const career = db.getCareerById(req.params.careerId);
  if (!career) {
    res.status(404).json({ error: 'Career not found.' });
    return;
  }

  const questions = db.getQuestionsByCareer(career.id);
  // Strip correctAnswer and explanation for the test-taking client
  const clientQuestions = questions.map(q => ({
    id: q.id,
    skillId: q.skillId,
    questionText: q.questionText,
    codeSnippet: q.codeSnippet,
    options: q.options,
    difficulty: q.difficulty
  }));

  res.json({
    careerId: career.id,
    careerName: career.name,
    questions: clientQuestions
  });
});

/**
 * POST /api/assessment/submit
 * Protected - evaluates user answers deterministically, calculates readiness,
 * and generates dynamic roadmap.
 */
apiRouter.post('/assessment/submit', requireAuth, (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.userId;
    const { careerId, answers } = req.body;

    if (!careerId || !Array.isArray(answers)) {
      res.status(400).json({ error: 'Career ID and answers array are required.' });
      return;
    }

    const career = db.getCareerById(careerId);
    if (!career) {
      res.status(404).json({ error: 'Career not found.' });
      return;
    }

    const careerQuestions = db.getQuestionsByCareer(career.id);
    const previousAssessments = db.getAssessmentsByUser(userId);

    // Deterministically compute scores
    const scoringResult = ScoringService.calculateAssessmentScores(
      careerQuestions,
      answers,
      previousAssessments
    );

    // Save assessment record
    const assessment = db.createAssessment({
      userId,
      careerId: career.id,
      careerName: career.name,
      totalQuestions: scoringResult.totalQuestions,
      correctAnswers: scoringResult.correctAnswers,
      overallScore: scoringResult.overallScore,
      careerReadiness: scoringResult.careerReadiness,
      status: 'COMPLETED',
      completedAt: new Date().toISOString()
    });

    // Save answers
    const questionMap = new Map(careerQuestions.map(q => [q.id, q]));
    const answerRecords = answers.map(ans => {
      const q = questionMap.get(ans.questionId);
      return {
        assessmentId: assessment.id,
        userId,
        questionId: ans.questionId,
        selectedAnswer: ans.selectedAnswer,
        isCorrect: q ? q.correctAnswer === ans.selectedAnswer : false,
        skillId: q?.skillId || 'unknown',
        skillName: q?.skillId || 'unknown'
      };
    });
    db.saveAssessmentAnswers(answerRecords);

    // Save skill scores
    const skillScoreRecords = scoringResult.skillScores.map(s => ({
      assessmentId: assessment.id,
      userId,
      skillId: s.skillId,
      skillName: s.skillName,
      userScore: s.userScore,
      targetScore: s.targetScore,
      gap: s.gap,
      status: s.status
    }));
    db.saveSkillScores(skillScoreRecords);

    // Generate dynamic personalized roadmap based on weakest skills
    const roadmap = RoadmapService.generatePersonalizedRoadmap(
      userId,
      career.id,
      assessment.id,
      scoringResult.skillScores
    );

    res.status(201).json({
      message: 'Assessment submitted and scored successfully.',
      assessmentId: assessment.id,
      assessment: {
        id: assessment.id,
        careerName: career.name,
        totalQuestions: scoringResult.totalQuestions,
        correctAnswers: scoringResult.correctAnswers,
        overallScore: scoringResult.overallScore,
        careerReadiness: scoringResult.careerReadiness,
        previousScore: scoringResult.previousScore,
        improvement: scoringResult.improvement,
        completedAt: assessment.completedAt
      },
      skillScores: scoringResult.skillScores,
      strongestSkills: scoringResult.strongestSkills,
      weakestSkills: scoringResult.weakestSkills,
      topSkillGaps: scoringResult.topSkillGaps,
      roadmapId: roadmap.id
    });
  } catch (error) {
    console.error('Assessment submission error:', error);
    res.status(500).json({ error: 'Failed to process assessment submission.' });
  }
});

/**
 * GET /api/assessment/history
 * Protected - returns chronological history of user's assessments.
 */
apiRouter.get('/assessment/history', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const assessments = db.getAssessmentsByUser(userId);

  // Compute delta between consecutive assessments
  const enriched = assessments.map((curr, idx, arr) => {
    const prev = arr[idx + 1];
    const improvement = prev ? Math.round((curr.overallScore - prev.overallScore) * 10) / 10 : 0;
    return {
      id: curr.id,
      careerId: curr.careerId,
      careerName: curr.careerName,
      totalQuestions: curr.totalQuestions,
      correctAnswers: curr.correctAnswers,
      overallScore: curr.overallScore,
      careerReadiness: curr.careerReadiness,
      improvement,
      completedAt: curr.completedAt || curr.createdAt
    };
  });

  res.json(enriched);
});

/**
 * GET /api/assessment/:id
 * Protected - returns detailed results for a specific assessment.
 */
apiRouter.get('/assessment/:id', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const assessment = db.getAssessmentById(req.params.id);
  if (!assessment || assessment.userId !== userId) {
    res.status(404).json({ error: 'Assessment not found.' });
    return;
  }

  const skillScores = db.getSkillScoresByAssessment(assessment.id);
  const answers = db.getAnswersByAssessment(assessment.id);

  // Get question explanations
  const questions = db.getQuestionsByCareer(assessment.careerId);
  const questionMap = new Map(questions.map(q => [q.id, q]));

  const detailedAnswers = answers.map(ans => {
    const q = questionMap.get(ans.questionId);
    return {
      questionId: ans.questionId,
      questionText: q?.questionText || '',
      options: q?.options || [],
      selectedAnswer: ans.selectedAnswer,
      correctAnswer: q?.correctAnswer,
      isCorrect: ans.isCorrect,
      explanation: q?.explanation || '',
      difficulty: q?.difficulty || 'Medium'
    };
  });

  res.json({
    assessment,
    skillScores,
    answers: detailedAnswers
  });
});

// ================= SKILLS & GAPS ROUTES =================

/**
 * GET /api/skills
 * Protected - returns user's latest skill scores.
 */
apiRouter.get('/skills', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const scores = db.getLatestSkillScoresByUser(userId);
  res.json(scores);
});

/**
 * GET /api/skills/gaps
 * Protected - returns user's calculated top skill gaps.
 */
apiRouter.get('/skills/gaps', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const scores = db.getLatestSkillScoresByUser(userId);

  if (scores.length === 0) {
    res.json({
      hasData: false,
      overallReadiness: null,
      topSkillGaps: [],
      strongestSkills: [],
      weakestSkills: []
    });
    return;
  }

  const sortedByGap = [...scores].sort((a, b) => b.gap - a.gap);
  const sortedByScore = [...scores].sort((a, b) => b.userScore - a.userScore);
  const assessments = db.getAssessmentsByUser(userId);
  const latestAssessment = assessments[0];

  res.json({
    hasData: true,
    overallReadiness: latestAssessment?.careerReadiness || 0,
    topSkillGaps: sortedByGap.slice(0, 3),
    strongestSkills: sortedByScore.filter(s => s.status === 'Strong' || s.userScore >= 70),
    weakestSkills: sortedByGap.filter(s => s.gap > 0 || s.status === 'Needs Improvement'),
    allSkills: scores
  });
});

// ================= ROADMAP ROUTES =================

/**
 * GET /api/roadmap
 * Protected - returns user's current personalized roadmap.
 */
apiRouter.get('/roadmap', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const roadmaps = db.getRoadmapsByUser(userId);
  const latestRoadmap = roadmaps[0];

  if (!latestRoadmap) {
    res.json({
      hasRoadmap: false,
      roadmap: null
    });
    return;
  }

  const tasks = db.getRoadmapTasks(latestRoadmap.id);

  res.json({
    hasRoadmap: true,
    roadmap: {
      ...latestRoadmap,
      tasks
    }
  });
});

/**
 * POST /api/roadmap/tasks/:id/complete
 * Protected - marks a roadmap task as completed or toggles status.
 */
apiRouter.post('/roadmap/tasks/:id/complete', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const currentTask = db.updateRoadmapTask(req.params.id, {
    status: req.body.status === 'PENDING' ? 'PENDING' : 'COMPLETED'
  });

  if (!currentTask || currentTask.userId !== userId) {
    res.status(404).json({ error: 'Roadmap task not found.' });
    return;
  }

  const roadmap = db.getRoadmapById(currentTask.roadmapId);

  res.json({
    message: 'Task status updated.',
    task: currentTask,
    roadmapProgress: roadmap?.progressPercentage || 0,
    completedTasks: roadmap?.completedTasks || 0,
    totalTasks: roadmap?.totalTasks || 0
  });
});

// ================= PROGRESS METRICS ROUTES =================

/**
 * GET /api/progress
 * Protected - returns professional career progress metrics.
 */
apiRouter.get('/progress', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const user = db.findUserById(userId)!;
  const assessments = db.getAssessmentsByUser(userId);
  const roadmaps = db.getRoadmapsByUser(userId);
  const latestRoadmap = roadmaps[0];
  const latestSkills = db.getLatestSkillScoresByUser(userId);

  const masteredSkillsCount = latestSkills.filter(s => s.userScore >= 80).length;

  res.json({
    user: {
      fullName: user.fullName,
      email: user.email,
      targetCareerId: user.targetCareerId
    },
    assessmentCount: assessments.length,
    latestScore: assessments[0]?.overallScore || null,
    careerReadiness: assessments[0]?.careerReadiness || null,
    roadmapCompletionPercentage: latestRoadmap?.progressPercentage || 0,
    totalRoadmapTasks: latestRoadmap?.totalTasks || 0,
    completedRoadmapTasks: latestRoadmap?.completedTasks || 0,
    masteredSkillsCount,
    totalSkillsCount: latestSkills.length,
    assessmentHistory: assessments.map(a => ({
      id: a.id,
      careerName: a.careerName,
      score: a.overallScore,
      readiness: a.careerReadiness,
      completedAt: a.completedAt || a.createdAt
    }))
  });
});

// ================= AI CAREER ADVISOR & ANALYSIS ROUTES =================

/**
 * POST /api/ai/chat
 * Protected - interactive multi-turn career advisor & mock interview simulation.
 */
apiRouter.post('/ai/chat', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const user = db.findUserById(userId)!;
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const career = db.getCareerById(user.targetCareerId);
    const assessments = db.getAssessmentsByUser(userId);
    const latestAssessment = assessments[0];
    const skillScores = latestAssessment ? db.getSkillScoresByAssessment(latestAssessment.id) : [];

    const reply = await GeminiService.chatWithAdvisor({
      messages,
      careerName: career?.name || 'Software Developer',
      candidateName: user.fullName,
      latestScore: latestAssessment?.overallScore,
      careerReadiness: latestAssessment?.careerReadiness,
      skillScores: skillScores.map(s => ({
        skillName: s.skillName,
        userScore: s.userScore,
        targetScore: s.targetScore,
        gap: s.gap
      }))
    });

    res.json({
      reply,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('AI Chatbot error:', error);
    res.status(500).json({ error: 'Failed to generate career advisor reply.' });
  }
});

/**
 * POST /api/ai/analyze
 * Protected - calls server-side Gemini 3.7 Flash for deep, structured gap analysis.
 */
apiRouter.post('/ai/analyze', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const assessments = db.getAssessmentsByUser(userId);

    if (assessments.length === 0) {
      res.status(400).json({ error: 'Please complete an assessment before requesting AI analysis.' });
      return;
    }

    const latest = assessments[0];
    const skillScores = db.getSkillScoresByAssessment(latest.id);
    const career = db.getCareerById(latest.careerId);

    const analysis = await GeminiService.generateCareerAnalysis({
      careerName: career?.name || 'Software Developer',
      overallScore: latest.overallScore,
      careerReadiness: latest.careerReadiness,
      skillScores: skillScores.map(s => ({
        skillName: s.skillName,
        userScore: s.userScore,
        targetScore: s.targetScore,
        gap: s.gap,
        status: s.status
      })),
      assessmentHistoryCount: assessments.length
    });

    res.json({ analysis });
  } catch (error) {
    console.error('AI Analysis generation error:', error);
    res.status(500).json({ error: 'Failed to generate AI career analysis.' });
  }
});

// ================= PROFILE & SETTINGS ROUTES =================

/**
 * GET /api/user/profile
 * Protected - returns user profile and summary statistics.
 */
apiRouter.get('/user/profile', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const user = db.findUserById(userId)!;
  const career = db.getCareerById(user.targetCareerId);
  const assessments = db.getAssessmentsByUser(userId);
  const roadmaps = db.getRoadmapsByUser(userId);
  const latestRoadmap = roadmaps[0];

  res.json({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    targetCareerId: user.targetCareerId,
    targetCareerName: career?.name || 'Software Developer',
    assessmentCount: assessments.length,
    latestScore: assessments[0]?.overallScore || null,
    careerReadiness: assessments[0]?.careerReadiness || null,
    roadmapProgress: latestRoadmap?.progressPercentage || 0,
    createdAt: user.createdAt
  });
});

/**
 * PUT /api/user/profile
 * Protected - updates full name or target career.
 */
apiRouter.put('/user/profile', requireAuth, (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const { fullName, targetCareerId, customCareerName } = req.body;

  const updates: Partial<{ fullName: string; targetCareerId: string }> = {};
  if (fullName && typeof fullName === 'string') updates.fullName = fullName.trim();
  
  if (targetCareerId === 'custom' && customCareerName && customCareerName.trim()) {
    const customCareer = db.createCustomCareer({ name: customCareerName.trim() });
    updates.targetCareerId = customCareer.id;
  } else if (targetCareerId && typeof targetCareerId === 'string') {
    const career = db.getCareerById(targetCareerId);
    if (career) updates.targetCareerId = career.id;
  }

  const updatedUser = db.updateUser(userId, updates);
  if (!updatedUser) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }

  const career = db.getCareerById(updatedUser.targetCareerId);

  res.json({
    message: 'Profile updated successfully.',
    user: {
      id: updatedUser.id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      targetCareerId: updatedUser.targetCareerId,
      targetCareerName: career?.name || 'Software Developer'
    }
  });
});

// ================= MUSIC & AUDIO GENERATION (LYRIA) =================

/**
 * POST /api/music/generate
 * Generates focus/study soundtrack or celebration anthem using Lyria 3 Clip / Pro.
 */
apiRouter.post('/music/generate', async (req: Request, res: Response): Promise<void> => {
  try {
    const { prompt, mode, title } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Music prompt description is required.' });
      return;
    }

    const musicResult = await GeminiService.generateMusicTrack({
      prompt: prompt.trim(),
      mode: mode === 'pro' ? 'pro' : 'clip',
      title: title?.trim(),
    });

    res.json({
      success: true,
      ...musicResult,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Music generation route error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate music soundtrack.' });
  }
});

// ================= VISUAL ASSET & IMAGE STUDIO (GEMINI 3.1 FLASH IMAGE) =================

/**
 * POST /api/images/generate
 * Creates visual architecture diagrams, portfolio badges, and certificates with Gemini 3.1 Flash Image.
 */
apiRouter.post('/images/generate', async (req: Request, res: Response): Promise<void> => {
  try {
    const { prompt, aspectRatio, imageSize } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Image prompt description is required.' });
      return;
    }

    const imageResult = await GeminiService.generateVisualAsset({
      prompt: prompt.trim(),
      aspectRatio: aspectRatio || '1:1',
      imageSize: imageSize || '1K',
    });

    res.json({
      success: true,
      ...imageResult,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Image generation route error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate image.' });
  }
});

/**
 * POST /api/images/edit
 * Edits existing images and diagrams using Gemini 3.1 Flash Image preview.
 */
apiRouter.post('/images/edit', async (req: Request, res: Response): Promise<void> => {
  try {
    const { prompt, base64ImageData, mimeType } = req.body;

    if (!prompt || !base64ImageData) {
      res.status(400).json({ error: 'Both prompt and base64ImageData are required for image editing.' });
      return;
    }

    const editResult = await GeminiService.editVisualAsset({
      prompt: prompt.trim(),
      base64ImageData,
      mimeType: mimeType || 'image/png',
    });

    res.json({
      success: true,
      ...editResult,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Image edit route error:', error);
    res.status(500).json({ error: error.message || 'Failed to edit image.' });
  }
});

