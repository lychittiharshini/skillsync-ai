import fs from 'fs';
import path from 'path';
import { 
  SEED_CAREERS, 
  SEED_QUESTIONS, 
  CAREER_CATEGORIES,
  SeedCareer, 
  SeedQuestion 
} from './seedData.js';

export type { SeedCareer, SeedQuestion };
export { CAREER_CATEGORIES };

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  targetCareerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentRecord {
  id: string;
  userId: string;
  careerId: string;
  careerName: string;
  totalQuestions: number;
  correctAnswers: number;
  overallScore: number;
  careerReadiness: number;
  status: 'IN_PROGRESS' | 'COMPLETED';
  completedAt: string;
  createdAt: string;
}

export interface AssessmentAnswerRecord {
  id: string;
  assessmentId: string;
  userId: string;
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  skillId: string;
  skillName: string;
  createdAt: string;
}

export interface SkillScoreRecord {
  id: string;
  assessmentId: string;
  userId: string;
  skillId: string;
  skillName: string;
  userScore: number;
  targetScore: number;
  gap: number;
  status: 'Strong' | 'Developing' | 'Needs Improvement';
  createdAt: string;
}

export interface RoadmapTaskRecord {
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

export interface RoadmapRecord {
  id: string;
  userId: string;
  careerId: string;
  assessmentId?: string;
  totalTasks: number;
  completedTasks: number;
  progressPercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface DatabaseSchema {
  users: UserRecord[];
  careers: SeedCareer[];
  customCareers: SeedCareer[];
  questions: SeedQuestion[];
  assessments: AssessmentRecord[];
  assessmentAnswers: AssessmentAnswerRecord[];
  skillScores: SkillScoreRecord[];
  roadmaps: RoadmapRecord[];
  roadmapTasks: RoadmapTaskRecord[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadDatabase();
  }

  private loadDatabase(): DatabaseSchema {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        parsed.careers = SEED_CAREERS;
        if (!Array.isArray(parsed.customCareers)) {
          parsed.customCareers = [];
        }
        if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
          parsed.questions = [...SEED_QUESTIONS];
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Could not read existing db.json, creating new database instance:', e);
    }

    const initialDb: DatabaseSchema = {
      users: [],
      careers: SEED_CAREERS,
      customCareers: [],
      questions: [...SEED_QUESTIONS],
      assessments: [],
      assessmentAnswers: [],
      skillScores: [],
      roadmaps: [],
      roadmapTasks: [],
    };

    this.saveDatabase(initialDb);
    return initialDb;
  }

  private saveDatabase(dataToSave?: DatabaseSchema) {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave || this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to persist db.json to disk:', e);
    }
  }

  // ================= USER OPERATIONS =================
  findUserByEmail(email: string): UserRecord | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  findUserById(id: string): UserRecord | undefined {
    return this.data.users.find(u => u.id === id);
  }

  createUser(user: Omit<UserRecord, 'id' | 'createdAt' | 'updatedAt'>): UserRecord {
    const newUser: UserRecord = {
      ...user,
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.saveDatabase();
    return newUser;
  }

  updateUser(id: string, updates: Partial<UserRecord>): UserRecord | undefined {
    const user = this.findUserById(id);
    if (!user) return undefined;
    Object.assign(user, updates, { updatedAt: new Date().toISOString() });
    this.saveDatabase();
    return user;
  }

  // ================= CAREER OPERATIONS =================
  getCareers(): SeedCareer[] {
    return [...this.data.careers, ...(this.data.customCareers || [])];
  }

  getCareerById(idOrSlug: string): SeedCareer | undefined {
    const all = this.getCareers();
    return all.find(c => c.id === idOrSlug || c.slug === idOrSlug);
  }

  createCustomCareer(input: { name: string; category?: string; description?: string }): SeedCareer {
    const cleanName = input.name.trim();
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const id = `career_custom_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    // Generate intelligent default skills for this custom career path
    const customCareer: SeedCareer = {
      id,
      name: cleanName,
      slug,
      category: input.category || 'Custom Career Tracks',
      description: input.description || `Specialized career track focused on mastering core technical competencies and industry best practices for ${cleanName}.`,
      icon: 'Target',
      skills: [
        { id: `skill_${id}_foundations`, name: `${cleanName} Foundations & Core Principles`, slug: 'core-foundations', description: `Core concepts, theory, and operational architecture required for ${cleanName}.`, targetScore: 80 },
        { id: `skill_${id}_advanced`, name: `Advanced Engineering & Design Patterns`, slug: 'advanced-patterns', description: `High-scale implementation patterns, concurrency, and architecture paradigms.`, targetScore: 80 },
        { id: `skill_${id}_tools`, name: `Toolchain, Frameworks & Modern Ecosystem`, slug: 'tools-ecosystem', description: `Standard tooling, libraries, and execution environments used in ${cleanName}.`, targetScore: 80 },
        { id: `skill_${id}_reliability`, name: `Performance, Reliability & Optimization`, slug: 'performance-reliability', description: `Latency profiling, scalability bottlenecks, resource management, and fault tolerance.`, targetScore: 80 },
        { id: `skill_${id}_security`, name: `Security, Governance & Best Practices`, slug: 'security-governance', description: `Security controls, vulnerability mitigation, compliance, and clean code standards.`, targetScore: 80 },
        { id: `skill_${id}_delivery`, name: `Testing, Deployment & Production Operations`, slug: 'testing-production', description: `Automated test suites, CI/CD integration, monitoring, and telemetry.`, targetScore: 80 }
      ]
    };

    if (!this.data.customCareers) {
      this.data.customCareers = [];
    }
    this.data.customCareers.push(customCareer);
    this.saveDatabase();
    return customCareer;
  }

  // ================= QUESTION OPERATIONS =================
  getQuestionsByCareer(careerId: string): SeedQuestion[] {
    const directQuestions = this.data.questions.filter(q => q.careerId === careerId);
    if (directQuestions.length >= 12) {
      return directQuestions;
    }

    // Dynamic question synthesis if career doesn't have pre-seeded questions
    const career = this.getCareerById(careerId);
    if (!career) return directQuestions;

    const syntheticQuestions: SeedQuestion[] = [];
    const skills = career.skills;

    // Generate 2-3 targeted technical questions per skill to reach 15 questions
    skills.forEach((skill, sIdx) => {
      // Question 1: Conceptual & Fundamental
      syntheticQuestions.push({
        id: `q_${career.id}_${skill.id}_1`,
        careerId: career.id,
        skillId: skill.id,
        questionText: `In the context of ${career.name}, what is the primary objective of mastering "${skill.name}"?`,
        options: [
          `To enforce deterministic reliability, reduce operational bottlenecks, and satisfy senior production standards.`,
          `To bypass code reviews and eliminate the need for automated regression testing.`,
          `To maximize local memory usage and execute CPU instructions synchronously without threads.`,
          `To avoid documenting system architecture and API contracts.`
        ],
        correctAnswer: 0,
        explanation: `Mastering ${skill.name} ensures system reliability, architectural consistency, and predictable execution under production workloads.`,
        difficulty: 'Medium'
      });

      // Question 2: Trade-off & Engineering Decision
      syntheticQuestions.push({
        id: `q_${career.id}_${skill.id}_2`,
        careerId: career.id,
        skillId: skill.id,
        questionText: `When designing systems around "${skill.name}" for a high-throughput ${career.name} workload, which trade-off is most critical to evaluate?`,
        options: [
          `Balancing resource efficiency, latency boundaries, and maintainability against premature optimization.`,
          `Selecting the newest unreleased library regardless of community adoption or vulnerability CVEs.`,
          `Hardcoding connection parameters directly into client-side bundles.`,
          `Disabling database indexing and replication to reduce storage overhead.`
        ],
        correctAnswer: 0,
        explanation: `Senior engineers must balance latency SLAs, throughput targets, and maintainability without incurring unnecessary technical debt.`,
        difficulty: sIdx % 2 === 0 ? 'Medium' : 'Hard'
      });

      // Question 3: Best Practice / Troubleshooting
      if (syntheticQuestions.length < 15) {
        syntheticQuestions.push({
          id: `q_${career.id}_${skill.id}_3`,
          careerId: career.id,
          skillId: skill.id,
          questionText: `Which diagnostic strategy is most effective when isolating failure modes in "${skill.name}"?`,
          options: [
            `Instrumenting structured telemetry logs, distributed tracing, and verifying boundary conditions.`,
            `Restarting containers in an infinite loop without analyzing memory or core dump logs.`,
            `Disabling all firewall rules and elevating global access permissions.`,
            `Removing unit tests that fail during the deployment pipeline.`
          ],
          correctAnswer: 0,
          explanation: `Systematic debugging relies on telemetry metrics, structured log correlation, and reproducing edge cases in isolated testing environments.`,
          difficulty: 'Hard'
        });
      }
    });

    // Cache the generated questions into DB for determinism
    const newQuestions = syntheticQuestions.slice(0, 15);
    this.data.questions.push(...newQuestions);
    this.saveDatabase();

    return newQuestions;
  }

  // ================= ASSESSMENT OPERATIONS =================
  createAssessment(assessment: Omit<AssessmentRecord, 'id' | 'createdAt'>): AssessmentRecord {
    const newAssessment: AssessmentRecord = {
      ...assessment,
      id: `asm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString()
    };
    this.data.assessments.unshift(newAssessment);
    this.saveDatabase();
    return newAssessment;
  }

  getAssessmentsByUser(userId: string): AssessmentRecord[] {
    return this.data.assessments
      .filter(a => a.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getAssessmentById(id: string): AssessmentRecord | undefined {
    return this.data.assessments.find(a => a.id === id);
  }

  saveAssessmentAnswers(answers: Omit<AssessmentAnswerRecord, 'id' | 'createdAt'>[]): void {
    const now = new Date().toISOString();
    const records = answers.map(ans => ({
      ...ans,
      id: `ans_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now
    }));
    this.data.assessmentAnswers.push(...records);
    this.saveDatabase();
  }

  getAnswersByAssessment(assessmentId: string): AssessmentAnswerRecord[] {
    return this.data.assessmentAnswers.filter(a => a.assessmentId === assessmentId);
  }

  saveSkillScores(scores: Omit<SkillScoreRecord, 'id' | 'createdAt'>[]): void {
    const now = new Date().toISOString();
    const records = scores.map(s => ({
      ...s,
      id: `sc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now
    }));
    this.data.skillScores.push(...records);
    this.saveDatabase();
  }

  getSkillScoresByAssessment(assessmentId: string): SkillScoreRecord[] {
    return this.data.skillScores.filter(s => s.assessmentId === assessmentId);
  }

  getLatestSkillScoresByUser(userId: string): SkillScoreRecord[] {
    const assessments = this.getAssessmentsByUser(userId);
    if (assessments.length === 0) return [];
    return this.getSkillScoresByAssessment(assessments[0].id);
  }

  // ================= ROADMAP OPERATIONS =================
  createRoadmap(roadmap: Omit<RoadmapRecord, 'id' | 'createdAt' | 'updatedAt'>): RoadmapRecord {
    // Deactivate old active roadmap for this career if any
    const newRoadmap: RoadmapRecord = {
      ...roadmap,
      id: `rdm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.roadmaps.unshift(newRoadmap);
    this.saveDatabase();
    return newRoadmap;
  }

  getRoadmapsByUser(userId: string): RoadmapRecord[] {
    return this.data.roadmaps
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getRoadmapById(id: string): RoadmapRecord | undefined {
    return this.data.roadmaps.find(r => r.id === id);
  }

  saveRoadmapTasks(tasks: Omit<RoadmapTaskRecord, 'id' | 'createdAt'>[]): RoadmapTaskRecord[] {
    const now = new Date().toISOString();
    const records: RoadmapTaskRecord[] = tasks.map(t => ({
      ...t,
      id: `tsk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now
    }));
    this.data.roadmapTasks.push(...records);
    this.saveDatabase();
    return records;
  }

  getRoadmapTasks(roadmapId: string): RoadmapTaskRecord[] {
    return this.data.roadmapTasks
      .filter(t => t.roadmapId === roadmapId)
      .sort((a, b) => a.order - b.order);
  }

  updateRoadmapTask(taskId: string, updates: Partial<RoadmapTaskRecord>): RoadmapTaskRecord | undefined {
    const task = this.data.roadmapTasks.find(t => t.id === taskId);
    if (!task) return undefined;

    Object.assign(task, updates);
    if (updates.status === 'COMPLETED' && !task.completedAt) {
      task.completedAt = new Date().toISOString();
      task.completionPercentage = 100;
    } else if (updates.status === 'PENDING') {
      task.completedAt = undefined;
      task.completionPercentage = 0;
    }

    // Recalculate parent roadmap progress
    const roadmap = this.getRoadmapById(task.roadmapId);
    if (roadmap) {
      const allTasks = this.getRoadmapTasks(roadmap.id);
      const completed = allTasks.filter(t => t.status === 'COMPLETED').length;
      roadmap.completedTasks = completed;
      roadmap.progressPercentage = allTasks.length > 0 ? Math.round((completed / allTasks.length) * 100) : 0;
      roadmap.updatedAt = new Date().toISOString();
    }

    this.saveDatabase();
    return task;
  }
}

export const db = new Database();
