import React, { useState, useEffect } from 'react';
import { User, Target, Save, CheckCircle2, Sparkles, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../lib/api';
import { Career } from '../types';

export const ProfilePage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [targetCareerId, setTargetCareerId] = useState(user?.targetCareerId || 'career_swe');
  const [customCareerName, setCustomCareerName] = useState('');
  const [careers, setCareers] = useState<Career[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setTargetCareerId(user.targetCareerId);
    }
    apiClient.getCareers().then(setCareers).catch(() => {});
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      await apiClient.updateProfile({
        fullName,
        targetCareerId,
        customCareerName: targetCareerId === 'custom' ? customCareerName.trim() : undefined
      });
      await refreshUser();
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setSaving(false);
    }
  };

  const categorizedCareers = careers.reduce((acc, c) => {
    const cat = c.category || 'General Engineering';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(c);
    return acc;
  }, {} as Record<string, Career[]>);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Candidate Profile & Target Career Track</h1>
            <p className="text-xs text-slate-400">
              Calibrate your diagnostic assessment benchmark across 50+ enterprise engineering tracks or create your own.
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center space-x-2 text-emerald-400 text-xs animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Profile and target career track successfully updated!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address (Account Identifier)
            </label>
            <input
              type="email"
              disabled
              value={user?.email || ''}
              className="w-full px-4 py-2.5 bg-slate-850 border border-slate-800 rounded-xl text-slate-400 text-xs cursor-not-allowed"
            />
            <p className="text-[11px] text-slate-500 mt-1">Email is locked to ensure strict account and diagnostic data isolation.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Target Career Role (50+ Specialized Profiles)
            </label>
            <select
              value={targetCareerId}
              onChange={(e) => setTargetCareerId(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer"
            >
              {Object.entries(categorizedCareers).map(([category, items]) => (
                <optgroup key={category} label={category} className="bg-slate-900 font-bold text-cyan-400">
                  {(items as Career[]).map((c: Career) => (
                    <option key={c.id} value={c.id} className="bg-slate-900 text-white font-normal">
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              ))}
              <optgroup label="Custom Role" className="bg-slate-900 font-bold text-amber-400">
                <option value="custom" className="bg-slate-900 text-amber-300 font-medium">
                  + Other / Custom Career Path...
                </option>
              </optgroup>
            </select>

            {targetCareerId === 'custom' && (
              <div className="mt-3 p-3.5 bg-slate-800/90 border border-cyan-500/40 rounded-xl animate-fadeIn">
                <label className="block text-[11px] font-semibold text-cyan-300 mb-1 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Specify Custom Career Track Title</span>
                </label>
                <input
                  type="text"
                  required
                  value={customCareerName}
                  onChange={(e) => setCustomCareerName(e.target.value)}
                  placeholder="e.g. Distributed Consensus Engineer, Quantum Computing Researcher..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Skill Gap AI will synthesize custom skill requirements and questions for this track.
                </p>
              </div>
            )}

            <p className="text-[11px] text-slate-500 mt-1.5">
              Switching your target role aligns your future diagnostic assessments, skill gap matrices, and dynamic roadmaps.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving Changes...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
