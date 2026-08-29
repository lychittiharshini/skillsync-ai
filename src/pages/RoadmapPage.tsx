import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckSquare, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  AlertTriangle, 
  ArrowRight, 
  Play, 
  Filter, 
  MessageSquare,
  TrendingUp,
  Target
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { Roadmap, RoadmapTask } from '../types';

export const RoadmapPage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterPriority, setFilterPriority] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchRoadmap = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getRoadmap();
      if (data.hasRoadmap && data.roadmap) {
        setRoadmap(data.roadmap);
      } else {
        setRoadmap(null);
      }
    } catch (err) {
      console.warn('Roadmap fetch issue:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, [user?.targetCareerId]);

  const handleToggleTask = async (taskId: string, currentStatus: 'PENDING' | 'COMPLETED') => {
    if (completingId) return;
    setCompletingId(taskId);
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';

    try {
      const res = await apiClient.completeRoadmapTask(taskId, newStatus);
      
      // Update local state
      setRoadmap(prev => {
        if (!prev) return null;
        const updatedTasks = prev.tasks.map(t => 
          t.id === taskId ? { ...t, status: newStatus, completionPercentage: newStatus === 'COMPLETED' ? 100 : 0 } : t
        );
        return {
          ...prev,
          completedTasks: res.completedTasks,
          progressPercentage: res.roadmapProgress,
          tasks: updatedTasks
        };
      });

      await refreshUser();

      setToastMessage(newStatus === 'COMPLETED' ? 'Milestone marked completed!' : 'Milestone marked pending.');
      setTimeout(() => setToastMessage(null), 2500);
    } catch (err) {
      console.error('Failed to update task:', err);
    } finally {
      setCompletingId(null);
    }
  };

  const filteredTasks = (roadmap?.tasks || []).filter(task => {
    if (filterPriority !== 'ALL' && task.priority !== filterPriority) return false;
    if (filterStatus === 'PENDING' && task.status !== 'PENDING') return false;
    if (filterStatus === 'COMPLETED' && task.status !== 'COMPLETED') return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Toast alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-850 text-white font-medium border border-cyan-500/40 text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
              Targeted Upskilling Plan
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Skill Gap Action Roadmap
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Dynamically prioritized milestones generated specifically from your diagnostic skill gaps for <strong className="text-cyan-300">{user?.targetCareerName || 'Software Developer'}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/chat"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 border border-cyan-500/30 text-cyan-300 text-xs font-semibold rounded-xl flex items-center space-x-2 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>Discuss Tasks with AI</span>
            </Link>
            <Link
              to="/assessment"
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl flex items-center space-x-2 shadow-md shadow-cyan-500/20 transition-all"
            >
              <span>Retake Diagnostic Exam</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Roadmap Progress Stats */}
        {roadmap && (
          <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-300">Milestone Progress</span>
                <span className="font-bold text-cyan-400">{roadmap.progressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${roadmap.progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <p className="text-xs text-slate-400">Milestones Completed</p>
              <p className="text-xl font-bold text-white mt-1">
                {roadmap.completedTasks} <span className="text-xs text-slate-500 font-normal">/ {roadmap.totalTasks} tasks</span>
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <p className="text-xs text-slate-400">High-Priority Focus</p>
              <p className="text-xl font-bold text-rose-400 mt-1">
                {roadmap.tasks.filter(t => t.priority === 'High' && t.status === 'PENDING').length} <span className="text-xs text-slate-500 font-normal">critical gaps remaining</span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      {!roadmap ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-xl space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
            <CheckSquare className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white">No Roadmap Generated Yet</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Complete the 15-question skill assessment to benchmark your competencies and auto-generate your personalized roadmap.
          </p>
          <div className="pt-2">
            <Link
              to="/assessment"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 hover:scale-105 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Take Diagnostic Exam</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs">
            <div className="flex items-center space-x-2 text-slate-400">
              <Filter className="w-4 h-4" />
              <span className="font-semibold text-slate-200">Filter Milestones:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Status Filters */}
              <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setFilterStatus('ALL')}
                  className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                    filterStatus === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All ({roadmap.tasks.length})
                </button>
                <button
                  onClick={() => setFilterStatus('PENDING')}
                  className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                    filterStatus === 'PENDING' ? 'bg-slate-800 text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Pending ({roadmap.tasks.filter(t => t.status === 'PENDING').length})
                </button>
                <button
                  onClick={() => setFilterStatus('COMPLETED')}
                  className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                    filterStatus === 'COMPLETED' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Completed ({roadmap.completedTasks})
                </button>
              </div>

              {/* Priority Filters */}
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="ALL">All Priorities</option>
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
          </div>

          {/* Tasks List */}
          <div className="space-y-3">
            {filteredTasks.map((task) => {
              const isCompleted = task.status === 'COMPLETED';
              return (
                <div
                  key={task.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCompleted
                      ? 'bg-slate-950/40 border-slate-850 opacity-80'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-3.5 flex-1">
                      <button
                        onClick={() => handleToggleTask(task.id, task.status)}
                        disabled={completingId === task.id}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                          isCompleted
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-pointer hover:bg-emerald-500/30'
                            : 'border border-slate-600 hover:border-cyan-500 hover:bg-cyan-500/10 cursor-pointer'
                        }`}
                        title={isCompleted ? 'Click to mark pending' : 'Click to mark complete'}
                      >
                        {isCompleted && <CheckCircle2 className="w-4 h-4 fill-emerald-400 text-slate-950" />}
                      </button>

                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-xs font-bold ${isCompleted ? 'line-through text-slate-400' : 'text-white'}`}>
                            {task.title}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            task.priority === 'High'
                              ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                              : task.priority === 'Medium'
                              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}>
                            {task.priority} Priority
                          </span>
                          <span className="text-[10px] font-medium text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                            {task.skillName}
                          </span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center space-x-2">
                      <button
                        onClick={() => handleToggleTask(task.id, task.status)}
                        disabled={completingId === task.id}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 ${
                          isCompleted
                            ? 'bg-slate-800 text-emerald-400 border border-slate-700 hover:bg-slate-750'
                            : 'bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 hover:text-white'
                        }`}
                      >
                        {completingId === task.id 
                          ? 'Saving...' 
                          : isCompleted 
                          ? 'Completed (Undo)' 
                          : 'Mark Completed'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
