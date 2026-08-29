import axios from 'axios';
import { 
  User, 
  Career, 
  AssessmentPrep, 
  AssessmentQuestion, 
  AssessmentSubmissionResult, 
  AssessmentHistoryItem, 
  Roadmap, 
  ProgressSummary, 
  AIAnalysis, 
  SkillScore 
} from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
});

// Attach JWT token to all outgoing requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('skillgap_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercept 401 unauthenticated errors to redirect to login if token is expired
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isAuthEndpoint = error.config?.url?.includes('/auth/login') || error.config?.url?.includes('/auth/register');
      if (!isAuthEndpoint) {
        localStorage.removeItem('skillgap_token');
      }
    }
    return Promise.reject(error);
  }
);

export const apiClient = {
  // Auth
  async register(data: { fullName: string; email: string; password: string; confirmPassword?: string; targetCareerId?: string; customCareerName?: string }) {
    const res = await api.post<{ message: string; token: string; user: User }>('/auth/register', data);
    return res.data;
  },

  async login(data: { email: string; password: string }) {
    const res = await api.post<{ message: string; token: string; user: User }>('/auth/login', data);
    return res.data;
  },

  async loginWithGoogle(data: { email: string; fullName: string; uid?: string; targetCareerId?: string; customCareerName?: string }) {
    const res = await api.post<{ message: string; token: string; user: User }>('/auth/google', data);
    return res.data;
  },

  async getMe() {
    const res = await api.get<User & { latestAssessment: any }>('/auth/me');
    return res.data;
  },

  // Careers
  async getCareers() {
    const res = await api.get<Career[]>('/careers');
    return res.data;
  },

  async createCustomCareer(data: { name: string; category?: string; description?: string }) {
    const res = await api.post<Career>('/careers/custom', data);
    return res.data;
  },

  async getCareer(id: string) {
    const res = await api.get<Career>(`/careers/${id}`);
    return res.data;
  },

  // Assessment
  async startAssessment(careerId?: string) {
    const res = await api.post<AssessmentPrep>('/assessment/start', { careerId });
    return res.data;
  },

  async getAssessmentQuestions(careerId: string) {
    const res = await api.get<{ careerId: string; careerName: string; questions: AssessmentQuestion[] }>(`/assessment/${careerId}/questions`);
    return res.data;
  },

  async submitAssessment(data: { careerId: string; answers: { questionId: string; selectedAnswer: number }[] }) {
    const res = await api.post<AssessmentSubmissionResult>('/assessment/submit', data);
    return res.data;
  },

  async getAssessmentHistory() {
    const res = await api.get<AssessmentHistoryItem[]>('/assessment/history');
    return res.data;
  },

  async getAssessmentDetail(id: string) {
    const res = await api.get<any>(`/assessment/${id}`);
    return res.data;
  },

  // Skills
  async getSkills() {
    const res = await api.get<SkillScore[]>('/skills');
    return res.data;
  },

  async getSkillGaps() {
    const res = await api.get<{
      hasData: boolean;
      overallReadiness: number | null;
      topSkillGaps: SkillScore[];
      strongestSkills: SkillScore[];
      weakestSkills: SkillScore[];
      allSkills?: SkillScore[];
    }>('/skills/gaps');
    return res.data;
  },

  // Roadmap
  async getRoadmap() {
    const res = await api.get<{ hasRoadmap: boolean; roadmap: Roadmap | null }>('/roadmap');
    return res.data;
  },

  async completeRoadmapTask(taskId: string, status?: 'COMPLETED' | 'PENDING') {
    const res = await api.post<{
      message: string;
      task: any;
      roadmapProgress: number;
      completedTasks: number;
      totalTasks: number;
    }>(`/roadmap/tasks/${taskId}/complete`, { status });
    return res.data;
  },

  // Progress Metrics
  async getProgress() {
    const res = await api.get<ProgressSummary>('/progress');
    return res.data;
  },

  // AI Career Advisor Chat
  async sendAIChat(messages: { role: 'user' | 'assistant' | 'system'; content: string }[]) {
    const res = await api.post<{ reply: string; timestamp: string }>('/ai/chat', { messages });
    return res.data;
  },

  // AI Career Diagnostic Analysis
  async generateAIAnalysis() {
    const res = await api.post<{ analysis: AIAnalysis }>('/ai/analyze');
    return res.data;
  },

  // Profile & Settings
  async getProfile() {
    const res = await api.get<any>('/user/profile');
    return res.data;
  },

  async updateProfile(data: { fullName?: string; targetCareerId?: string; customCareerName?: string }) {
    const res = await api.put<{ message: string; user: User }>('/user/profile', data);
    return res.data;
  },

  // Resume Analyzer
  async analyzeResume(data: any) {
    const res = await api.post<any>('/analyze-resume', data);
    return res.data;
  },

  async generateSkillExam(data: any) {
    const res = await api.post<any>('/generate-skill-exam', data);
    return res.data;
  },

  async evaluateExam(data: any) {
    const res = await api.post<any>('/evaluate-exam', data);
    return res.data;
  },

  async evaluateInterviewDrill(data: any) {
    const res = await api.post<any>('/evaluate-interview-drill', data);
    return res.data;
  },

  async generateDeepDive(data: any) {
    const res = await api.post<any>('/generate-deep-dive', data);
    return res.data;
  },

  // AI Focus Soundtracks & Music (Lyria)
  async generateMusic(data: { prompt: string; mode?: 'clip' | 'pro'; title?: string }) {
    const res = await api.post<{
      success: boolean;
      audioBase64: string;
      mimeType: string;
      lyrics?: string;
      title: string;
      duration: string;
      isSyntheticFallback?: boolean;
    }>('/music/generate', data);
    return res.data;
  },

  // Visual Assets & Diagrams Studio (Gemini 3.1 Flash Image)
  async generateImage(data: { prompt: string; aspectRatio?: '1:1' | '16:9' | '4:3' | '9:16'; imageSize?: '512px' | '1K' | '2K' }) {
    const res = await api.post<{
      success: boolean;
      imageUrl: string;
      prompt: string;
      aspectRatio: string;
      isSyntheticFallback?: boolean;
    }>('/images/generate', data);
    return res.data;
  },

  async editImage(data: { prompt: string; base64ImageData: string; mimeType?: string }) {
    const res = await api.post<{
      success: boolean;
      imageUrl: string;
      prompt: string;
      isSyntheticFallback?: boolean;
    }>('/images/edit', data);
    return res.data;
  }
};

export default api;
