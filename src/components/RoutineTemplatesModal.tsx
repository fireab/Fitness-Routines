import React from 'react';
import { WeeklyPlan } from '../types';
import { TEMPLATE_PRESETS } from '../data/defaultPlans';
import { X, Sparkles, Check, Dumbbell, Calendar } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: WeeklyPlan) => void;
  currentPlanName: string;
}

export const RoutineTemplatesModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSelectPlan,
  currentPlanName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div
        className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400">
              Preset Splits &amp; Templates
            </span>
            <h2 className="text-xl font-bold text-white">Choose a Workout Split</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-sm text-zinc-400">
            Select a pre-built proven weekly template to jumpstart your training, or you can keep customizing your current routine.
          </p>

          <div className="space-y-3">
            {TEMPLATE_PRESETS.map((preset) => {
              const isCurrent = currentPlanName === preset.plan.name;
              // Count total movements
              const totalExercises = Object.values(preset.plan.days).reduce(
                (sum, d) => sum + d.exercises.length,
                0
              );
              const trainingDays = Object.values(preset.plan.days).filter((d) => !d.isRestDay).length;

              return (
                <div
                  key={preset.id}
                  className={`p-5 rounded-xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isCurrent
                      ? 'bg-emerald-500/10 border-emerald-500/40'
                      : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{preset.name}</h3>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-zinc-950 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{preset.description}</p>
                    <div className="flex items-center gap-4 text-xs text-zinc-500 pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        {trainingDays} Training Days / week
                      </span>
                      <span className="flex items-center gap-1">
                        <Dumbbell className="w-3.5 h-3.5 text-blue-400" />
                        {totalExercises} Total Exercises
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onSelectPlan(preset.plan);
                      onClose();
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                      isCurrent
                        ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-md shadow-emerald-500/20'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {isCurrent ? 'Reload Template' : 'Load Split'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
