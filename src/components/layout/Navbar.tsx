import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Sparkles, 
  CheckSquare, 
  BarChart3, 
  FileText, 
  LogOut, 
  User, 
  MessageSquare,
  ChevronDown,
  Brain,
  ShieldCheck,
  Target,
  Briefcase,
  Mic,
  Wand2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: Compass },
    { label: 'Assessment', path: '/assessment', icon: ShieldCheck },
    { label: 'My Roadmap', path: '/roadmap', icon: CheckSquare },
    { label: 'Skill Gaps', path: '/skills', icon: BarChart3 },
    { label: 'Live Voice', path: '/live-voice', icon: Mic, badge: 'LIVE' },
    { label: 'Creative Studio', path: '/creative-studio', icon: Wand2, badge: 'NEW' },
    { label: 'AI Advisor', path: '/chat', icon: MessageSquare, badge: 'AI' },
    { label: 'Resume Analyzer', path: '/resume-analyzer', icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-6">
            <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                    Skill Gap AI
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                    Enterprise
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Career Intelligence & Diagnostics</p>
              </div>
            </Link>

            {/* Target Career Pill */}
            {isAuthenticated && user && (
              <div className="hidden xl:flex items-center space-x-2 bg-slate-800/80 border border-slate-700/70 px-3 py-1.5 rounded-lg text-xs">
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-400">Target Role:</span>
                <span className="font-semibold text-cyan-300 max-w-[220px] truncate">{user.targetCareerName || 'Software Developer'}</span>
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          {isAuthenticated && (
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 relative ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-1 text-[9px] font-bold px-1.5 py-0.2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Action Area */}
          <div className="flex items-center space-x-3">
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3">
                {/* AI Chat Quick Trigger */}
                <Link
                  to="/chat"
                  className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>AI Advisor</span>
                </Link>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700/80 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors focus:outline-none"
                  >
                    <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center font-bold text-xs text-white shadow-inner">
                      {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="hidden md:inline-block text-xs font-medium text-slate-200 max-w-[120px] truncate">
                      {user.fullName}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Menu Dropdown Modal */}
                  {showUserMenu && (
                    <div 
                      className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl py-2 z-50 text-slate-200"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <div className="px-4 py-2.5 border-b border-slate-800">
                        <p className="text-xs font-semibold text-white truncate">{user.fullName}</p>
                        <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                        <div className="mt-2 flex items-center space-x-1.5 text-[11px] text-cyan-400 bg-slate-800/80 px-2 py-1 rounded">
                          <Target className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{user.targetCareerName || 'Software Developer'}</span>
                        </div>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="flex items-center space-x-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>Profile & Target Career</span>
                        </Link>
                        <Link
                          to="/assessment"
                          className="flex items-center space-x-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-slate-400" />
                          <span>Diagnostic Assessment</span>
                        </Link>
                        <Link
                          to="/chat"
                          className="flex items-center space-x-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-cyan-400" />
                          <span>AI Career Mentor Chat</span>
                        </Link>
                        <Link
                          to="/roadmap"
                          className="flex items-center space-x-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                        >
                          <CheckSquare className="w-4 h-4 text-slate-400" />
                          <span>Personalized Roadmap</span>
                        </Link>
                      </div>

                      <div className="pt-1 border-t border-slate-800">
                        <button
                          onClick={logout}
                          className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
