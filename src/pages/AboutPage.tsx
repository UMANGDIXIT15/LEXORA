import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  Code2,
  CheckCircle2,
  FileText,
  School,
  GraduationCap
} from 'lucide-react';
import { LexoraLogo } from '../components/LexoraLogo';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-10">
      {/* Header */}
      <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-purple-500/30 bg-[#0c1124] text-center space-y-4">
        <div className="flex justify-center mb-1">
          <LexoraLogo size="lg" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>Explainable AI & Mathematical Transparency</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-5xl text-white">
          About LEXORA
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          &ldquo;Find the right book for the way you learn.&rdquo; Bridging the gap between university syllabi, personal learning styles, and classic academic literature.
        </p>
      </div>

      {/* The Core Formula Section */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/20 bg-[#090d1e] space-y-6">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <h2 className="font-heading font-bold text-xl text-white">The Multi-Factor Ranking Engine</h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Traditional online bookstore ratings favor broad generalist books over deep, rigorous textbooks required for rigorous university coursework. LEXORA uses a deterministic, multi-criterion weighted formula:
        </p>

        {/* Math Formula Card */}
        <div className="p-5 rounded-2xl bg-[#060914] border border-purple-500/40 font-mono text-xs sm:text-sm space-y-2 text-center text-purple-200">
          <div className="text-white font-bold text-base">
            Overall Score = (0.40 × S) + (0.25 × P) + (0.20 × L) + (0.15 × Q)
          </div>
          <div className="text-[11px] text-slate-400">
            Where <strong>S</strong> = Syllabus Overlap, <strong>P</strong> = Purpose Fit, <strong>L</strong> = Level Alignment, <strong>Q</strong> = Book Rigor/Quality
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-1.5">
            <span className="font-bold text-purple-300 block">1. Syllabus Matching (40%)</span>
            <p className="text-slate-400 leading-relaxed">
              Analyzes uploaded PDF text or course outlines to extract lecture topics, calculating high-dimensional keyword intersection against table-of-contents trees.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-1.5">
            <span className="font-bold text-indigo-300 block">2. Purpose Alignment (25%)</span>
            <p className="text-slate-400 leading-relaxed">
              Differentiates between students needing rapid midterm exam problem solving vs. learners seeking rigorous mathematical proofs.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-1.5">
            <span className="font-bold text-cyan-300 block">3. Level Calibration (20%)</span>
            <p className="text-slate-400 leading-relaxed">
              Ensures introductory learners are not overwhelmed by dense graduate-level texts while ensuring advanced students receive deep systems rigor.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#070b18] border border-slate-800 space-y-1.5">
            <span className="font-bold text-emerald-300 block">4. Academic Quality (15%)</span>
            <p className="text-slate-400 leading-relaxed">
              Incorporates verified faculty adoptions, problem quality benchmarks, and textbook peer evaluations across leading institutions.
            </p>
          </div>
        </div>
      </div>

      {/* University Integration */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/20 bg-[#090d1e] space-y-4">
        <div className="flex items-center gap-2">
          <School className="w-5 h-5 text-cyan-400" />
          <h2 className="font-heading font-bold text-xl text-white">University Curriculum Integration</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          LEXORA comes pre-calibrated with syllabus benchmarks from MIT, Stanford, UC Berkeley, and Carnegie Mellon University, spanning Data Structures, Operating Systems, Database Internals, and Computer Networking.
        </p>
      </div>
    </div>
  );
};
