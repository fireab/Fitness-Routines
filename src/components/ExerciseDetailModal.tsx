import React from 'react';
import { Exercise } from '../types';
import { ExerciseGif } from './ExerciseGif';
import { X, Dumbbell, Target, Layers, Plus } from 'lucide-react';

interface Props {
  exercise: Exercise | null;
  onClose: () => void;
  onAddToRoutine?: (exercise: Exercise) => void;
  dayTitle?: string;
}

export const ExerciseDetailModal: React.FC<Props> = ({
  exercise,
  onClose,
  onAddToRoutine,
  dayTitle,
}) => {
  if (!exercise) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/80">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400">
              Exercise Guide
            </span>
            <h2 className="text-xl font-bold text-white capitalize">{exercise.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Animated GIF demonstration */}
          <div className="relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex items-center justify-center min-h-[260px] p-2">
            <ExerciseGif
              gifUrl={exercise.gifUrl}
              exerciseId={exercise.id}
              name={exercise.name}
              className="max-h-[300px] w-auto"
              imgClassName="max-h-[300px] w-auto object-contain rounded-lg"
            />
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur px-2.5 py-1 rounded-md text-xs font-medium text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Animated Guide
            </div>
          </div>

          {/* Muscle & Equipment Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-800/60 p-3 rounded-xl border border-zinc-700/50">
              <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target Muscle</span>
              </div>
              <p className="text-white font-medium capitalize text-sm">{exercise.target || 'General'}</p>
            </div>

            <div className="bg-zinc-800/60 p-3 rounded-xl border border-zinc-700/50">
              <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                <span>Body Part</span>
              </div>
              <p className="text-white font-medium capitalize text-sm">{exercise.bodyPart || 'Full Body'}</p>
            </div>

            <div className="bg-zinc-800/60 p-3 rounded-xl border border-zinc-700/50">
              <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                <Dumbbell className="w-3.5 h-3.5 text-amber-400" />
                <span>Equipment</span>
              </div>
              <p className="text-white font-medium capitalize text-sm">{exercise.equipment || 'Body Weight'}</p>
            </div>
          </div>

          {/* Secondary muscles if any */}
          {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
            <div>
              <p className="text-xs font-medium text-zinc-400 mb-2">Secondary Muscles Involved:</p>
              <div className="flex flex-wrap gap-1.5">
                {exercise.secondaryMuscles.map((m, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 text-xs capitalize border border-zinc-700"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Step-by-Step Instructions */}
          {exercise.instructions && (
            <div className="bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-zinc-200 mb-2 flex items-center gap-2">
                <span>Form &amp; Execution Guidance</span>
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {exercise.instructions}
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-800 bg-zinc-900/90">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition"
          >
            Close
          </button>

          {onAddToRoutine && (
            <button
              onClick={() => {
                onAddToRoutine(exercise);
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add to {dayTitle ? dayTitle : 'Routine'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
