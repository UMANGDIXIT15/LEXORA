import React, { useState } from 'react';
import { X, Sparkles, LogIn, UserPlus, GraduationCap, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { LexoraLogo } from './LexoraLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  const { showToast } = useLibrary();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [level, setLevel] = useState('Intermediate');
  const [purpose, setPurpose] = useState('Exam Preparation');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isRegister) {
        await register({
          name: name || 'Student Learner',
          email: email || 'student@university.edu',
          preferredLevel: level,
          preferredPurpose: purpose
        });
        showToast('Account created successfully! Welcome to LEXORA.');
      } else {
        await login(email || 'alex.rivera@university.edu');
        showToast('Logged in successfully.');
      }
      onClose();
    } catch (err: any) {
      showToast(err.message || 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handle1ClickDemo = async () => {
    setIsSubmitting(true);
    try {
      await login('alex.rivera@university.edu');
      showToast('Logged in as Alex Rivera (MIT CS Demo Account)');
      onClose();
    } catch (e) {
      showToast('Demo login ready');
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in" id="auth-modal-backdrop">
      <div className="relative w-full max-w-md rounded-2xl glass-panel border border-purple-500/40 shadow-2xl p-6 bg-[#0a0f20] text-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          id="btn-close-auth-modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          {/* Larger Brand Logo for Login/Register */}
          <div className="mb-3 flex justify-center">
            <LexoraLogo size="lg" id="auth-modal-logo" />
          </div>
          <h3 className="font-heading font-bold text-xl text-white">
            {isRegister ? 'Create Academic Profile' : 'Sign in to LEXORA'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isRegister
              ? 'Personalize your book recommendation weights & syllabus parser'
              : 'Access your saved textbooks, reading progress, and custom weights'}
          </p>
        </div>

        {/* 1-Click Demo Login Banner */}
        <button
          type="button"
          onClick={handle1ClickDemo}
          disabled={isSubmitting}
          className="w-full mb-5 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600/30 to-indigo-600/30 hover:from-purple-600/40 hover:to-indigo-600/40 border border-purple-500/40 text-purple-200 text-xs font-semibold flex items-center justify-between transition group"
          id="btn-one-click-demo-login"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform" />
            1-Click Instant Demo (Alex Rivera • MIT CS)
          </span>
          <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="relative flex py-2 items-center mb-4">
          <div className="flex-grow border-t border-slate-800" />
          <span className="flex-shrink mx-3 text-[11px] text-slate-400 uppercase font-mono">Or Continue With Email</span>
          <div className="flex-grow border-t border-slate-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {isRegister && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Jordan Hayes"
                className="w-full px-3 py-2 rounded-xl bg-[#070a14] border border-slate-800 text-white focus:outline-none focus:border-purple-500"
                id="input-register-name"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">University Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="alex.rivera@university.edu"
              className="w-full px-3 py-2 rounded-xl bg-[#070a14] border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              id="input-auth-email"
            />
          </div>

          {isRegister && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Default Level</label>
                <select
                  value={level}
                  onChange={e => setLevel(e.target.value)}
                  className="w-full px-2 py-2 rounded-xl bg-[#070a14] border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Primary Purpose</label>
                <select
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  className="w-full px-2 py-2 rounded-xl bg-[#070a14] border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                >
                  <option value="Exam Preparation">Exam Prep</option>
                  <option value="Deep Understanding">Deep Understanding</option>
                  <option value="Quick Revision">Quick Revision</option>
                  <option value="Beginner Learning">Beginner Learning</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/30 transition disabled:opacity-50 mt-2"
            id="btn-auth-submit"
          >
            {isSubmitting ? 'Authenticating...' : isRegister ? 'Create Profile & Continue' : 'Sign In'}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs text-purple-400 hover:text-purple-300 transition"
              id="btn-toggle-auth-mode"
            >
              {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
