import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Sparkles, 
  Bot, 
  User as UserIcon, 
  Target, 
  Brain, 
  RotateCcw, 
  Copy, 
  Check, 
  Code2, 
  Briefcase, 
  HelpCircle,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  Mic,
  Wand2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { ChatMessage, SkillScore } from '../types';

const PROMPT_SUGGESTIONS = [
  {
    title: 'Mock Technical Interview',
    prompt: 'Conduct a realistic senior-level technical interview drill for my target role. Start with a foundational system architecture question.',
    icon: Code2
  },
  {
    title: 'Bridge Priority Skill Gaps',
    prompt: 'Break down my weakest skill gaps into a structured 30-day deliberate practice schedule with reference project ideas.',
    icon: TrendingUp
  },
  {
    title: 'Hiring Bar & Resume Tips',
    prompt: 'What specific production experience and metrics do hiring managers look for when screening candidates for this role?',
    icon: Briefcase
  },
  {
    title: 'System Design Drill',
    prompt: 'Give me a complex distributed system scenario for this domain and guide me step-by-step through the optimal trade-offs.',
    icon: Lightbulb
  }
];

export const AIChatbotPage: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [skillGaps, setSkillGaps] = useState<SkillScore[]>([]);
  const [readiness, setReadiness] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadUserContext();
    initializeWelcomeMessage();
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadUserContext = async () => {
    try {
      const gapsData = await apiClient.getSkillGaps();
      if (gapsData.hasData) {
        setSkillGaps(gapsData.topSkillGaps || []);
        setReadiness(gapsData.overallReadiness);
      }
    } catch (e) {
      console.warn('Could not load user skill context for chat:', e);
    }
  };

  const initializeWelcomeMessage = () => {
    const targetRole = user?.targetCareerName || 'Software Developer';
    const welcome: ChatMessage = {
      id: 'msg_welcome',
      role: 'assistant',
      content: `### Welcome, ${user?.fullName || 'Candidate'}!

I am your **AI Senior Career Strategist & Technical Bar Raiser** dedicated to your progression toward **${targetRole}**.

I have loaded your profile and technical diagnostics. You can ask me to:
- **Simulate Technical & Behavioral Interviews** with real-time feedback
- **Explain Complex Architectural Patterns & Code Examples**
- **Draft Accelerated 14-Day Study Curriculums** to close your biggest skill gaps
- **Critique Project Architectures & Resume Bullets** for maximum hiring impact

*Select a quick prompt below or type your technical question to begin.*`,
      timestamp: new Date().toISOString()
    };
    setMessages([welcome]);
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: `msg_usr_${Date.now()}`,
      role: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toISOString()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputPrompt('');
    setLoading(true);

    try {
      // Format messages for server Gemini API
      const apiPayload = newMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await apiClient.sendAIChat(apiPayload);

      const aiReplyMessage: ChatMessage = {
        id: `msg_ai_${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: res.timestamp || new Date().toISOString()
      };

      setMessages(prev => [...prev, aiReplyMessage]);
    } catch (error) {
      console.error('Failed to send AI chat message:', error);
      const errorMessage: ChatMessage = {
        id: `msg_err_${Date.now()}`,
        role: 'assistant',
        content: `I encountered an unexpected issue connecting to the career advisor service. Please check that your network connection is active and try again.`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    initializeWelcomeMessage();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex flex-col">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3.5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-bold text-slate-100 text-sm sm:text-base">AI Career Mentor & Technical Advisor</h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-xs text-slate-400">Contextual career intelligence grounded in your empirical diagnostic scores</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-lg text-xs">
              <Target className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-400">Target Role:</span>
              <span className="font-semibold text-cyan-300">{user?.targetCareerName || 'Software Developer'}</span>
              {readiness !== null && (
                <span className="ml-2 pl-2 border-l border-slate-700 text-emerald-400 font-bold">
                  {readiness}% Readiness
                </span>
              )}
            </div>

            <Link
              to="/live-voice"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-colors"
            >
              <Mic className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Live Voice</span>
            </Link>

            <Link
              to="/creative-studio"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Music & Assets</span>
            </Link>

            <button
              onClick={handleResetChat}
              title="Reset Conversation"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col">
        {/* Messages List */}
        <div className="flex-1 space-y-6 overflow-y-auto pr-1">
          {messages.map((msg) => {
            const isAI = msg.role === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800/60 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div className={`group relative max-w-3xl rounded-2xl p-4 sm:p-5 text-sm ${
                  isAI 
                    ? 'bg-slate-900 border border-slate-800 text-slate-200 shadow-md' 
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-900/20'
                }`}>
                  {/* Copy Button for AI Messages */}
                  {isAI && (
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  {/* Render content */}
                  <div className="prose prose-invert prose-sm max-w-none space-y-2 whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </div>

                  <div className={`mt-2.5 text-[10px] ${isAI ? 'text-slate-500' : 'text-cyan-200'} flex items-center justify-between`}>
                    <span>{isAI ? 'AI Principal Advisor' : 'You'}</span>
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                {!isAI && (
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                    <UserIcon className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Loading Indicator */}
          {loading && (
            <div className="flex items-start space-x-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800/60 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <Sparkles className="w-4 h-4 animate-spin text-cyan-400" />
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 text-sm text-slate-400 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse delay-150"></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse delay-300"></span>
                <span className="text-xs text-slate-400 ml-2 font-medium">Synthesizing technical career advice...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Suggestions (shown when short conversation) */}
        {messages.length <= 2 && (
          <div className="mt-4 pt-4 border-t border-slate-800/80">
            <p className="text-xs font-semibold text-slate-400 mb-3 flex items-center space-x-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>Recommended Quick Actions</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROMPT_SUGGESTIONS.map((sugg, idx) => {
                const Icon = sugg.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sugg.prompt)}
                    disabled={loading}
                    className="flex items-start space-x-2.5 p-3 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-slate-800/90 hover:border-cyan-500/30 text-left transition-all group"
                  >
                    <Icon className="w-4 h-4 text-cyan-400 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">
                        {sugg.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{sugg.prompt}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Message Input Box */}
        <div className="mt-4 pt-3 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2 bg-slate-900 border border-slate-800 focus-within:border-cyan-500/50 rounded-xl p-1.5 transition-colors shadow-lg"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder={`Ask for advice, system design drills, code review, or interview preparation for ${user?.targetCareerName || 'your target role'}...`}
              disabled={loading}
              className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputPrompt.trim() || loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-xs flex items-center space-x-1.5 transition-all shadow-md shadow-cyan-500/20"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            Skill Gap AI Advisor synthesizes senior-level engineering guidance. Connect your Gemini API Key in the environment settings to unlock real-time streaming drills.
          </p>
        </div>
      </div>
    </div>
  );
};
