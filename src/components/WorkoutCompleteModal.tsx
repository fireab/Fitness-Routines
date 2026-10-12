import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Clock, CheckCircle2, Dumbbell, Sparkles } from 'lucide-react';
import { WorkoutSessionLog } from '../types';

interface Props {
  isOpen: boolean;
  log: WorkoutSessionLog | null;
  onSaveAndExit: (notes: string) => void;
  onDiscard: () => void;
}

export const WorkoutCompleteModal: React.FC<Props> = ({
  isOpen,
  log,
  onSaveAndExit,
  onDiscard,
}) => {
  const [sessionNotes, setSessionNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#6ee7b7', '#3b82f6', '#fbbf24'],
        });
      } catch {
        // ignore
      }
    }
  }, [isOpen]);

  if (!isOpen || !log) return null;

  const minutes = Math.floor(log.durationSeconds / 60);
  const seconds = log.durationSeconds % 60;
  const timeFormatted = `${minutes}m ${seconds}s`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Trophy icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto shadow-inner shadow-emerald-500/20">
          <Trophy className="w-10 h-10 animate-bounce" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Workout Crushed!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">{log.routineTitle}</h2>
          <p className="text-xs text-zinc-400">
            Great discipline! All sets have been tracked and logged to your personal history.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 text-zinc-500 text-xs">
              <Clock className="w-3.5 h-3.5" /> Time
            </div>
            <p className="text-base font-bold text-white">{timeFormatted}</p>
          </div>

          <div className="space-y-1 border-x border-zinc-800">
            <div className="flex items-center justify-center gap-1 text-zinc-500 text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sets
            </div>
            <p className="text-base font-bold text-white">
              {log.totalSetsCompleted} / {log.totalSetsPlanned}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 text-zinc-500 text-xs">
              <Dumbbell className="w-3.5 h-3.5 text-blue-400" /> Moves
            </div>
            <p className="text-base font-bold text-white">{log.exercises.length}</p>
          </div>
        </div>

        {/* Workout notes */}
        <div className="text-left space-y-1.5">
          <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
            Session Reflection / Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
            placeholder="How did you feel? Hit any PRs? Notes for next time..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onDiscard}
            className="flex-1 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs transition"
          >
            Discard Log
          </button>
          <button
            type="button"
            onClick={() => onSaveAndExit(sessionNotes)}
            className="flex-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Save to Workout History
          </button>
        </div>
      </div>
    </div>
  );
};
