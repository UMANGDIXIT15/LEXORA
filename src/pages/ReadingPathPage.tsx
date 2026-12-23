import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  Calendar,
  Layers,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { ReadingPath, ReadingMilestone, Book } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';

interface ReadingPathPageProps {
  initialBook?: Book;
  onSelectBook: (book: Book) => void;
}

export const ReadingPathPage: React.FC<ReadingPathPageProps> = ({
  initialBook,
  onSelectBook
}) => {
  const { user } = useAuth();
  const { showToast } = useLibrary();
  const [readingPath, setReadingPath] = useState<ReadingPath | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeWeek, setActiveWeek] = useState(1);

  const subject = initialBook?.subjects[0] || user?.preferredSubjects?.[0] || 'Data Structures & Algorithms';
  const purpose = user?.preferredPurpose || 'Exam Preparation';
  const level = user?.preferredLevel || 'Intermediate';

  useEffect(() => {
    setIsLoading(true);
    api.getReadingPath(subject, purpose, level)
      .then(res => {
        setReadingPath(res.path);
      })
      .catch(console.warn)
      .finally(() => setIsLoading(false));
  }, [subject, purpose, level]);

  const handleToggleMilestone = async (milestone: ReadingMilestone) => {
    const nextStatus: 'Not Started' | 'In Progress' | 'Completed' = milestone.status === 'Completed' ? 'In Progress' : (milestone.status === 'In Progress' ? 'Completed' : 'In Progress');

    try {
      await api.updateReadingProgress(milestone.id, nextStatus);
      setReadingPath(prev => {
        if (!prev) return null;
        const updatedWeeks = prev.weeks.map(w => ({
          ...w,
          milestones: w.milestones.map(m => m.id === milestone.id ? { ...m, status: nextStatus } : m)
        }));
        const allM = updatedWeeks.flatMap(w => w.milestones);
        const comp = allM.filter(m => m.status === 'Completed').length;
        const newProg = Math.round((comp / allM.length) * 100);
        return { ...prev, weeks: updatedWeeks, overallProgress: newProg };
      });
      showToast(`Milestone updated to ${nextStatus}`);
    } catch (e) {
      showToast('Failed to update progress');
    }
  };

  if (isLoading || !readingPath) {
    return (
      <div className="max-w-4xl mx-auto py-24 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
        <p className="text-sm font-mono text-slate-400">Synthesizing personalized 4-week study curriculum...</p>
      </div>
    );
  }

  const currentWeekData = readingPath.weeks.find(w => w.weekNumber === activeWeek) || readingPath.weeks[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/30 bg-[#0c1124] space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Personalized Academic Curriculum</span>
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
              {readingPath.syllabusTitle}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Curated for {readingPath.subject} • {readingPath.purpose} • {readingPath.level} Level
            </p>
          </div>

          {/* Overall Progress Gauge */}
          <div className="p-4 rounded-2xl bg-[#090d1c] border border-purple-500/20 text-center min-w-[140px]">
            <span className="text-[10px] uppercase font-mono text-slate-400 block mb-1">Overall Mastery</span>
            <div className="flex items-baseline justify-center gap-1">
              <span className="font-heading font-black text-3xl text-emerald-400">{readingPath.overallProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${readingPath.overallProgress}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Week Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {readingPath.weeks.map(week => {
          const isSelected = activeWeek === week.weekNumber;
          const completedCount = week.milestones.filter(m => m.status === 'Completed').length;
          return (
            <button
              key={week.weekNumber}
              onClick={() => setActiveWeek(week.weekNumber)}
              className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                isSelected
                  ? 'bg-purple-600/30 border-purple-400 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-[#090e1e] border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
              id={`tab-week-${week.weekNumber}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-purple-300">Week {week.weekNumber}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300">
                  {completedCount}/{week.milestones.length} Done
                </span>
              </div>
              <h4 className="font-heading font-bold text-sm text-white truncate">{week.title}</h4>
            </button>
          );
        })}
      </div>

      {/* Active Week Milestone Breakdown */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-purple-500/20 bg-[#090e1e] space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase font-semibold">
              Week {currentWeekData.weekNumber} Focus Goal
            </span>
            <h2 className="font-heading font-bold text-xl text-white mt-0.5">{currentWeekData.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{currentWeekData.focus}</p>
          </div>
        </div>

        {/* Milestones List */}
        <div className="space-y-4">
          {currentWeekData.milestones.map((milestone) => {
            const isCompleted = milestone.status === 'Completed';
            const isInProgress = milestone.status === 'In Progress';
            return (
              <div
                key={milestone.id}
                className={`p-5 rounded-2xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  isCompleted
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200'
                    : isInProgress
                    ? 'bg-purple-950/20 border-purple-500/40 text-slate-200'
                    : 'bg-[#060914] border-slate-800/80 text-slate-400'
                }`}
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                      isCompleted ? 'bg-emerald-900 text-emerald-300' : isInProgress ? 'bg-purple-900 text-purple-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {milestone.status}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{milestone.chapterReference}</span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-white">{milestone.title}</h3>
                  <p className="text-xs text-slate-400">{milestone.practiceGoal}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {milestone.topics.map((t, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {milestone.estimatedHours}h
                  </span>

                  <button
                    onClick={() => handleToggleMilestone(milestone)}
                    className={`py-2 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                      isCompleted
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                    id={`btn-toggle-milestone-${milestone.id}`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
