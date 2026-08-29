import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SkillsAnalysisPage } from './pages/SkillsAnalysisPage';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { AIChatbotPage } from './pages/AIChatbotPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResumeAnalyzerPage } from './pages/ResumeAnalyzerPage';
import { LiveVoicePage } from './pages/LiveVoicePage';
import { CreativeStudioPage } from './pages/CreativeStudioPage';

// Public Route Guard for Login/Register (redirects to dashboard if already logged in)
const PublicAuthRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Auth Routes */}
              <Route 
                path="/login" 
                element={
                  <PublicAuthRoute>
                    <LoginPage />
                  </PublicAuthRoute>
                } 
              />
              <Route 
                path="/register" 
                element={
                  <PublicAuthRoute>
                    <RegisterPage />
                  </PublicAuthRoute>
                } 
              />

              {/* Protected Core Application Routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/assessment" 
                element={
                  <ProtectedRoute>
                    <AssessmentPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/roadmap" 
                element={
                  <ProtectedRoute>
                    <RoadmapPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/skills" 
                element={
                  <ProtectedRoute>
                    <SkillsAnalysisPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/ai-insights" 
                element={
                  <ProtectedRoute>
                    <AIInsightsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/chat" 
                element={
                  <ProtectedRoute>
                    <AIChatbotPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/resume-analyzer" 
                element={
                  <ProtectedRoute>
                    <ResumeAnalyzerPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/live-voice" 
                element={
                  <ProtectedRoute>
                    <LiveVoicePage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/creative-studio" 
                element={
                  <ProtectedRoute>
                    <CreativeStudioPage />
                  </ProtectedRoute>
                } 
              />

              {/* Default Redirect */}
              <Route path="/achievements" element={<Navigate to="/roadmap" replace />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
}
