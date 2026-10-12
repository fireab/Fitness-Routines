import React, { useState } from 'react';
import { WorkoutSessionLog } from '../types';
import { ExerciseGif } from './ExerciseGif';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Trash2,
  Dumbbell,
  ChevronDown,
  ChevronUp,
  History,
  Sparkles,
} from 'lucide-react';

interface Props {
  logs: WorkoutSessionLog[];
  onDeleteLog: (id: string) => void;
  onStartRoutineAgain: (dayOfWeek: WorkoutSessionLog['dayOfWeek']) => void;
}

export const WorkoutHistoryView: React.FC<Props> = ({
  logs,
  onDeleteLog,
  onStartRoutineAgain,
}) => {
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoStr;
    }
  };

  if (logs.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center bg-zinc-900 border border-zinc-800 rounded-3xl shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
          <History className="w-8 h-8 stroke-1" />
        </div>
        <div className="max-w-md mx-auto space-y-1">
          <h2 className="text-xl font-bold text-white">No Workouts Recorded Yet</h2>
          <p className="text-xs text-zinc-400">
            When you complete a workout session in the Workout Guide mode, your logged sets, weights, and times will be preserved here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Training Progression
          </span>
          <h2 className="text-2xl font-black text-white">Workout Session History</h2>
        </div>
        <div className="text-xs text-zinc-400 bg-zinc-900 px-3 py-1.5 rounded-xl border border-zinc-800">
          <strong className="text-white">{logs.length}</strong> Completed Sessions
        </div>
      </div>

      <div className="space-y-4">
        {logs.map((log) => {
          const isExpanded = expandedLogId === log.id;

          return (
            <div
              key={log.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg transition hover:border-zinc-750"
            >
              {/* Header row */}
              <div
                onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {log.dayOfWeek}
                    </span>
                    <span className="text-xs text-zinc-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {formatDate(log.date)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{log.routineTitle}</h3>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-4 text-xs text-zinc-300">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-400" />
                      {formatDuration(log.durationSeconds)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      {log.totalSetsCompleted} / {log.totalSetsPlanned} Sets
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteLog(log.id);
                      }}
                      className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-800 transition"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="text-zinc-400 p-1">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-zinc-800/80 bg-zinc-950/40 space-y-4">
                  {log.notes && (
                    <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 text-xs text-zinc-300 italic">
                      &quot;{log.notes}&quot;
                    </div>
                  )}

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Logged Exercises &amp; Sets:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {log.exercises.map((ex, i) => (
                        <div
                          key={i}
                          className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 space-y-2"
                        >
                          <div className="flex items-center gap-2.5">
                            <ExerciseGif
                              gifUrl={ex.gifUrl}
                              exerciseId={ex.exerciseId}
                              name={ex.name}
                              className="w-10 h-10 rounded-lg bg-zinc-950 p-0.5 border border-zinc-800 shrink-0"
                              imgClassName="w-full h-full object-contain"
                            />
                            <div className="min-w-0 flex-1">
                              <h5 className="text-xs font-bold text-white capitalize truncate">
                                {ex.name}
                              </h5>
                              <span className="text-[10px] text-emerald-400 capitalize">
                                {ex.target}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {ex.sets.map((s, sIdx) => (
                              <span
                                key={sIdx}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                  s.completed
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-zinc-800 text-zinc-500 line-through'
                                }`}
                              >
                                Set {s.setNumber}: {s.reps} reps {s.weight ? `@ ${s.weight}` : ''}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onStartRoutineAgain(log.dayOfWeek)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Train {log.dayOfWeek} Routine Again
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
