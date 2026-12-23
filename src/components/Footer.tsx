import React from 'react';
import { Sparkles, BookOpen, ShieldCheck, Cpu, Code2, Globe } from 'lucide-react';
import { LexoraLogo } from './LexoraLogo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-24 border-t border-slate-800/80 bg-[#040711] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4 md:col-span-1">
            <button
              onClick={() => setActiveTab('home')}
              className="group focus:outline-none transition-transform active:scale-95"
              id="footer-brand-logo"
              aria-label="LEXORA Home"
            >
              <LexoraLogo size="md" className="group-hover:scale-105" />
            </button>
            <p className="text-xs text-slate-400 leading-relaxed">
              &ldquo;Find the right book for the way you learn.&rdquo; An explainable AI recommendation platform matching academic textbooks to university syllabi, learning objectives, and student proficiency.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-cyan-400 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Explainable Ranking Engine</span>
            </div>
          </div>

          {/* Col 2: Core Subjects */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-3">Academic Fields</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => { setActiveTab('find-books'); }} className="hover:text-purple-300 transition">
                  Data Structures & Algorithms
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('find-books'); }} className="hover:text-purple-300 transition">
                  Operating Systems Architecture
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('find-books'); }} className="hover:text-purple-300 transition">
                  Database Management Systems
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('find-books'); }} className="hover:text-purple-300 transition">
                  Computer Networking & Protocols
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('find-books'); }} className="hover:text-purple-300 transition">
                  Artificial Intelligence & ML
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform Navigation */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-3">Explore LEXORA</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('find-books')} className="hover:text-cyan-300 transition">
                  Recommendation Wizard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('compare')} className="hover:text-cyan-300 transition">
                  Book Comparison Matrix
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('reading-path')} className="hover:text-cyan-300 transition">
                  Personalized Reading Path
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('library')} className="hover:text-cyan-300 transition">
                  Student Library Vault
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-cyan-300 transition">
                  Algorithm Transparency & Math
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Engine Architecture */}
          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-3">Scoring Weights</h4>
            <div className="p-3 rounded-xl bg-[#0a0f20] border border-purple-500/20 text-[11px] space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-purple-300">Syllabus / Content Match</span>
                <span className="text-white font-bold">40%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-indigo-300">Learning Purpose Alignment</span>
                <span className="text-white font-bold">25%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-300">Difficulty Level Match</span>
                <span className="text-white font-bold">20%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-300">Book Rigor & Quality</span>
                <span className="text-white font-bold">15%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} LEXORA Inc. Academic Book Intelligence. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-purple-400" /> Three.js 3D Engine</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Code2 className="w-3.5 h-3.5 text-cyan-400" /> Explainable Ranking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
