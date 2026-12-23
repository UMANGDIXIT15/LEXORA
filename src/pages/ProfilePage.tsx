import React, { useState } from 'react';
import {
  User as UserIcon,
  GraduationCap,
  Sparkles,
  Sliders,
  CheckCircle2,
  Bookmark,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';

export const ProfilePage: React.FC = () => {
  const { user, preferences, updatePreferences } = useAuth();
  const { showToast, items } = useLibrary();

  const [level, setLevel] = useState(preferences?.preferredDifficulty || user?.preferredLevel || 'Intermediate');
  const [purpose, setPurpose] = useState(preferences?.preferredLearningPurpose || user?.preferredPurpose || 'Exam Preparation');
  const [wSyllabus, setWSyllabus] = useState(preferences?.weights?.syllabusMatch ?? 0.40);
  const [wPurpose, setWPurpose] = useState(preferences?.weights?.purposeMatch ?? 0.25);
  const [wLevel, setWLevel] = useState(preferences?.weights?.levelMatch ?? 0.20);
  const [wQuality, setWQuality] = useState(preferences?.weights?.quality ?? 0.15);
  const [conceptBias, setConceptBias] = useState(preferences?.conceptBias ?? 50);

  const handleSaveSettings = async () => {
    await updatePreferences({
      preferredDifficulty: level as any,
      preferredLearningPurpose: purpose as any,
      conceptBias,
      weights: {
        syllabusMatch: wSyllabus,
        purposeMatch: wPurpose,
        levelMatch: wLevel,
        quality: wQuality
      }
    });
    showToast('Academic preferences updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Profile Header */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/30 bg-[#0c1124] flex flex-col sm:flex-row items-center gap-6">
        <img
          src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
          alt={user?.name || 'User'}
          className="w-20 h-20 rounded-2xl object-cover ring-2 ring-purple-500 shadow-xl"
        />
        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-950/80 border border-purple-800 text-purple-300 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>{user?.institution || 'MIT EECS / CS Dept'}</span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">{user?.name || 'Alex Rivera'}</h1>
          <p className="text-xs text-slate-400 font-mono">{user?.email || 'alex.rivera@university.edu'}</p>
        </div>

        <div className="flex sm:flex-col gap-2 text-xs font-mono">
          <div className="px-3 py-2 rounded-xl bg-[#080d1c] border border-slate-800 text-center">
            <span className="text-slate-500 block text-[10px]">Saved Books</span>
            <span className="text-purple-300 font-bold text-base">{items.length}</span>
          </div>
        </div>
      </div>

      {/* Preferences & Weights Tuner */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-6">
        <div>
          <h2 className="font-heading font-bold text-xl text-white">Algorithm & Scoring Personalization</h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure default parameters and custom mathematical weights for all future book recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Default Academic Level</label>
            <select
              value={level}
              onChange={e => setLevel(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#060914] border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Default Learning Purpose</label>
            <select
              value={purpose}
              onChange={e => setPurpose(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#060914] border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
            >
              <option value="Exam Preparation">Exam Preparation</option>
              <option value="Deep Understanding">Deep Understanding</option>
              <option value="Quick Revision">Quick Revision</option>
              <option value="Beginner Learning">Beginner Learning</option>
              <option value="Advanced Study">Advanced Study</option>
            </select>
          </div>
        </div>

        {/* Weights Sliders */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
            Custom Criterion Weights (Formula Sum)
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#060914] border border-slate-800 space-y-1">
              <div className="flex justify-between">
                <span className="text-purple-300">Syllabus Match Weight</span>
                <span className="text-white font-bold">{Math.round(wSyllabus * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={wSyllabus}
                onChange={e => setWSyllabus(parseFloat(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060914] border border-slate-800 space-y-1">
              <div className="flex justify-between">
                <span className="text-indigo-300">Purpose Match Weight</span>
                <span className="text-white font-bold">{Math.round(wPurpose * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.6"
                step="0.05"
                value={wPurpose}
                onChange={e => setWPurpose(parseFloat(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060914] border border-slate-800 space-y-1">
              <div className="flex justify-between">
                <span className="text-cyan-300">Student Level Weight</span>
                <span className="text-white font-bold">{Math.round(wLevel * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.5"
                step="0.05"
                value={wLevel}
                onChange={e => setWLevel(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060914] border border-slate-800 space-y-1">
              <div className="flex justify-between">
                <span className="text-emerald-300">Book Quality & Rigor Weight</span>
                <span className="text-white font-bold">{Math.round(wQuality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.4"
                step="0.05"
                value={wQuality}
                onChange={e => setWQuality(parseFloat(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSaveSettings}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition"
          id="btn-save-profile-settings"
        >
          Save Academic Profile Settings
        </button>
      </div>
    </div>
  );
};
