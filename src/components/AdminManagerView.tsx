import React, { useState } from 'react';
import { DayOfWeek, RoutineExercise, WeeklyPlan } from '../types';
import { ExerciseSearchModal } from './ExerciseSearchModal';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { RoutineTemplatesModal } from './RoutineTemplatesModal';
import { ExerciseGif } from './ExerciseGif';
import { exportPlanAsJson } from '../utils/storage';
import {
  Calendar,
  Plus,
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Clock,
  Repeat,
  Layers,
  Sparkles,
  Download,
  Upload,
  BedDouble,
  Info,
  Edit3,
  ArrowLeft,
  Check,
  ShieldCheck,
} from 'lucide-react';

interface Props {
  plan: WeeklyPlan;
  onUpdatePlan: (plan: WeeklyPlan) => void;
  onExitAdmin: () => void;
  activeDay: DayOfWeek;
  onSelectDay: (day: DayOfWeek) => void;
}

const DAYS: { key: DayOfWeek; label: string; short: string }[] = [
  { key: 'monday', label: 'Monday', short: 'Mon' },
  { key: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { key: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { key: 'thursday', label: 'Thursday', short: 'Thu' },
  { key: 'friday', label: 'Friday', short: 'Fri' },
  { key: 'saturday', label: 'Saturday', short: 'Sat' },
  { key: 'sunday', label: 'Sunday', short: 'Sun' },
];

export const AdminManagerView: React.FC<Props> = ({
  plan,
  onUpdatePlan,
  onExitAdmin,
  activeDay,
  onSelectDay,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [inspectExercise, setInspectExercise] = useState<RoutineExercise | null>(null);
  const [editingTitle, setEditingTitle] = useState(false);

  const currentDayData = plan.days[activeDay];

  // Helper to update active day
  const updateActiveDayData = (updater: (prev: typeof currentDayData) => typeof currentDayData) => {
    const updatedDay = updater(currentDayData);
    const newPlan: WeeklyPlan = {
      ...plan,
      days: {
        ...plan.days,
        [activeDay]: updatedDay,
      },
    };
    onUpdatePlan(newPlan);
  };

  // Add exercise to active day
  const handleAddExercise = (exerciseData: Omit<RoutineExercise, 'id'>) => {
    const newExercise: RoutineExercise = {
      ...exerciseData,
      id: `rex-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    };

    updateActiveDayData((day) => ({
      ...day,
      isRestDay: false,
      exercises: [...day.exercises, newExercise],
    }));
  };

  // Modify exercise field
  const handleUpdateExercise = (exerciseId: string, updates: Partial<RoutineExercise>) => {
    updateActiveDayData((day) => ({
      ...day,
      exercises: day.exercises.map((ex) => (ex.id === exerciseId ? { ...ex, ...updates } : ex)),
    }));
  };

  // Delete exercise
  const handleDeleteExercise = (exerciseId: string) => {
    updateActiveDayData((day) => ({
      ...day,
      exercises: day.exercises.filter((ex) => ex.id !== exerciseId),
    }));
  };

  // Duplicate exercise
  const handleDuplicateExercise = (index: number) => {
    const target = currentDayData.exercises[index];
    if (!target) return;
    const duplicated: RoutineExercise = {
      ...target,
      id: `rex-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: `${target.name} (Copy)`,
    };
    const nextList = [...currentDayData.exercises];
    nextList.splice(index + 1, 0, duplicated);
    updateActiveDayData((day) => ({ ...day, exercises: nextList }));
  };

  // Move exercise up/down
  const handleMoveExercise = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= currentDayData.exercises.length) return;

    const list = [...currentDayData.exercises];
    const [moved] = list.splice(index, 1);
    list.splice(nextIndex, 0, moved);

    updateActiveDayData((day) => ({ ...day, exercises: list }));
  };

  // Toggle Rest Day
  const handleToggleRestDay = () => {
    updateActiveDayData((day) => ({
      ...day,
      isRestDay: !day.isRestDay,
    }));
  };

  // Import JSON routine file
  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.days && parsed.days.monday) {
          onUpdatePlan(parsed);
        } else {
          window.alert('Invalid routine backup file.');
        }
      } catch {
        window.alert('Failed to read workout file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Copy active day to another day
  const handleCopyDayTo = (targetDay: DayOfWeek) => {
    if (targetDay === activeDay) return;
    const clonedExercises: RoutineExercise[] = currentDayData.exercises.map((ex) => ({
      ...ex,
      id: `rex-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    }));

    const newPlan: WeeklyPlan = {
      ...plan,
      days: {
        ...plan.days,
        [targetDay]: {
          ...currentDayData,
          day: targetDay,
          exercises: clonedExercises,
        },
      },
    };
    onUpdatePlan(newPlan);
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto pb-24 px-1">
      {/* Admin Mode Top Indicator & Exit Bar */}
      <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
              Routine Setup &amp; Configuration
            </span>
            <h2 className="text-sm font-bold text-white">Setup &amp; Customize Routines</h2>
          </div>
        </div>

        <button
          onClick={onExitAdmin}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs transition shadow-md shadow-emerald-500/20 active:scale-95"
        >
          <Check className="w-3.5 h-3.5 stroke-[3]" />
          <span>Done / Workout</span>
        </button>
      </div>

      {/* Routine Metadata & Global Actions Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Program Name (Tap to Edit)
            </span>
            {editingTitle ? (
              <input
                type="text"
                value={plan.name}
                autoFocus
                onBlur={() => setEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
                onChange={(e) => onUpdatePlan({ ...plan, name: e.target.value })}
                className="text-lg font-bold text-white bg-zinc-950 border border-emerald-500 rounded-xl px-3 py-1.5 w-full focus:outline-none"
              />
            ) : (
              <h1
                onClick={() => setEditingTitle(true)}
                className="text-lg sm:text-xl font-black text-white flex items-center gap-2 cursor-pointer hover:text-emerald-300 transition group"
                title="Click to rename program"
              >
                {plan.name}
                <Edit3 className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400" />
              </h1>
            )}
          </div>

          {/* Quick preset & export tools */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={() => setIsTemplatesOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-zinc-800 hover:bg-zinc-750 text-zinc-200 rounded-xl transition border border-zinc-700/60"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Preset Splits
            </button>

            <button
              onClick={() => exportPlanAsJson(plan)}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-750 rounded-xl border border-zinc-700/60 transition"
              title="Export Routine Backup"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
            </button>

            <label
              className="p-2 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-750 rounded-xl border border-zinc-700/60 transition cursor-pointer"
              title="Import Routine Backup"
            >
              <Upload className="w-3.5 h-3.5 text-purple-400" />
              <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* 7-Day Day Selector Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 shadow-md">
        <div className="flex sm:grid sm:grid-cols-7 gap-1.5 overflow-x-auto scrollbar-none pb-0.5 flex-nowrap">
          {DAYS.map(({ key, short }) => {
            const dayData = plan.days[key];
            const isSelected = activeDay === key;
            const count = dayData.exercises.length;
            const isRest = dayData.isRestDay;

            return (
              <button
                key={key}
                onClick={() => onSelectDay(key)}
                className={`py-2 px-2.5 sm:px-1 rounded-xl transition flex flex-col items-center justify-center text-center shrink-0 min-w-[46px] sm:min-w-0 flex-1 active:scale-95 ${
                  isSelected
                    ? 'bg-emerald-500 text-zinc-950 font-black shadow-md shadow-emerald-500/25 scale-[1.02]'
                    : 'bg-zinc-950/60 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                <span className="text-[11px] font-bold uppercase">{short}</span>
                <span className="text-[9px] mt-0.5 font-medium">
                  {isRest ? 'Rest' : `${count}ex`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Day Configuration Box */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5">
        {/* Day Header Inputs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Editing {DAYS.find((d) => d.key === activeDay)?.label} Routine
              </span>
            </div>

            <input
              type="text"
              value={currentDayData.title}
              onChange={(e) => updateActiveDayData((d) => ({ ...d, title: e.target.value }))}
              placeholder="e.g. Push - Chest, Shoulders & Triceps"
              className="text-base sm:text-xl font-bold text-white bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 focus:border-emerald-500 rounded-xl px-3 py-1.5 w-full max-w-md focus:outline-none transition"
            />

            <input
              type="text"
              value={currentDayData.notes || ''}
              onChange={(e) => updateActiveDayData((d) => ({ ...d, notes: e.target.value }))}
              placeholder="Add day notes or focus cues (e.g. Progressive overload on bench)..."
              className="text-xs text-zinc-300 bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-3 py-1 w-full max-w-lg focus:outline-none focus:border-zinc-700"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={handleToggleRestDay}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                currentDayData.isRestDay
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white border-zinc-700/60'
              }`}
            >
              <BedDouble className="w-4 h-4" />
              {currentDayData.isRestDay ? 'Rest Day' : 'Mark Rest Day'}
            </button>
          </div>
        </div>

        {/* Exercises List / Empty State */}
        {currentDayData.isRestDay ? (
          <div className="py-10 px-4 text-center bg-zinc-950/40 rounded-2xl border border-zinc-800 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mx-auto">
              <BedDouble className="w-6 h-6 stroke-1" />
            </div>
            <h3 className="text-sm font-bold text-white">Marked as Scheduled Rest Day</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              No exercises needed for recovery days. You can switch this day back to a workout day at any time.
            </p>
            <button
              onClick={handleToggleRestDay}
              className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-750 text-xs font-bold text-zinc-200"
            >
              Enable Training on this Day
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {currentDayData.exercises.length === 0 ? (
              <div className="py-10 px-4 text-center bg-zinc-950/40 rounded-2xl border border-dashed border-zinc-800 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                  <Plus className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-white">No Exercises in this Routine Yet</h3>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  Choose from 1,300+ movements with animated GIFs or add your own custom drill.
                </p>
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shadow-md shadow-emerald-500/20"
                >
                  Add First Exercise
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {currentDayData.exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-3.5 space-y-3 shadow-md"
                  >
                    {/* Top row: Thumb + Title + Reorder/Delete */}
                    <div className="flex items-center gap-3">
                      {/* Up/Down buttons */}
                      <div className="flex flex-col text-zinc-500 shrink-0">
                        <button
                          disabled={index === 0}
                          onClick={() => handleMoveExercise(index, 'up')}
                          className="p-1 hover:text-white disabled:opacity-20"
                          title="Move up"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={index === currentDayData.exercises.length - 1}
                          onClick={() => handleMoveExercise(index, 'down')}
                          className="p-1 hover:text-white disabled:opacity-20"
                          title="Move down"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Animated GIF demonstration thumbnail */}
                      <div
                        onClick={() => setInspectExercise(exercise)}
                        className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center shrink-0 p-0.5 cursor-pointer"
                        title="View animated form guide"
                      >
                        <ExerciseGif
                          gifUrl={exercise.gifUrl}
                          exerciseId={exercise.exerciseId}
                          name={exercise.name}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-contain"
                        />
                      </div>

                      {/* Name & tags */}
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-white capitalize truncate">
                          {exercise.name}
                        </h4>
                        <div className="flex flex-wrap gap-1 mt-1">
                          <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded capitalize">
                            {exercise.target}
                          </span>
                          <span className="text-[10px] text-zinc-400 bg-zinc-900 px-1.5 py-0.2 rounded capitalize">
                            {exercise.equipment}
                          </span>
                        </div>
                      </div>

                      {/* Duplicate & Delete */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleDuplicateExercise(index)}
                          className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition"
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteExercise(exercise.id)}
                          className="p-1.5 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-900 transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Middle row: Custom sets, reps, rest timer, weight */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-zinc-900">
                      {/* Sets */}
                      <div className="bg-zinc-900/90 p-2 rounded-xl border border-zinc-850 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                          <Layers className="w-3 h-3 text-blue-400" />
                          <span>Sets</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              handleUpdateExercise(exercise.id, {
                                sets: Math.max(1, exercise.sets - 1),
                              })
                            }
                            className="w-5 h-5 rounded bg-zinc-800 text-white font-bold text-xs flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold text-white">{exercise.sets}</span>
                          <button
                            onClick={() =>
                              handleUpdateExercise(exercise.id, {
                                sets: Math.min(10, exercise.sets + 1),
                              })
                            }
                            className="w-5 h-5 rounded bg-zinc-800 text-white font-bold text-xs flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Reps */}
                      <div className="bg-zinc-900/90 p-2 rounded-xl border border-zinc-850 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                          <Repeat className="w-3 h-3 text-emerald-400" />
                          <span>Reps</span>
                        </div>
                        <input
                          type="text"
                          value={exercise.reps}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, { reps: e.target.value })
                          }
                          className="w-14 bg-zinc-950 border border-zinc-750 rounded px-1.5 py-0.5 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      {/* Rest */}
                      <div className="bg-zinc-900/90 p-2 rounded-xl border border-zinc-850 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>Rest</span>
                        </div>
                        <select
                          value={exercise.restSeconds}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, {
                              restSeconds: Number(e.target.value),
                            })
                          }
                          className="bg-zinc-950 border border-zinc-750 rounded px-1 py-0.5 text-xs text-white font-bold focus:outline-none focus:border-emerald-500"
                        >
                          <option value={30}>30s</option>
                          <option value={45}>45s</option>
                          <option value={60}>60s</option>
                          <option value={90}>90s</option>
                          <option value={120}>120s</option>
                          <option value={180}>180s</option>
                        </select>
                      </div>

                      {/* Weight */}
                      <div className="bg-zinc-900/90 p-2 rounded-xl border border-zinc-850 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-400">Weight</span>
                        <input
                          type="text"
                          placeholder="e.g. 50kg"
                          value={exercise.targetWeight || ''}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, { targetWeight: e.target.value })
                          }
                          className="w-16 bg-zinc-950 border border-zinc-750 rounded px-1.5 py-0.5 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Notes line */}
                    <div>
                      <input
                        type="text"
                        placeholder="Coaching cues / notes (e.g. pause 2s at bottom)..."
                        value={exercise.notes || ''}
                        onChange={(e) =>
                          handleUpdateExercise(exercise.id, { notes: e.target.value })
                        }
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-zinc-300 focus:outline-none focus:border-zinc-700"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Add & Copy Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-750 text-white font-bold text-xs border border-zinc-700 shadow-sm transition"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                Add Movements from 1,300+ Database
              </button>

              {currentDayData.exercises.length > 0 && (
                <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
                  <span className="text-zinc-500">Copy to:</span>
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        handleCopyDayTo(e.target.value as DayOfWeek);
                        e.target.value = '';
                      }
                    }}
                    defaultValue=""
                    className="bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 rounded-lg px-2.5 py-1.5 focus:outline-none"
                  >
                    <option value="" disabled>
                      Select Day...
                    </option>
                    {DAYS.filter((d) => d.key !== activeDay).map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Exercise Search & Library Modal */}
      <ExerciseSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onAddExercise={handleAddExercise}
        dayTitle={currentDayData.title || DAYS.find((d) => d.key === activeDay)?.label || 'Day'}
      />

      {/* Preset Splits Modal */}
      <RoutineTemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        onSelectPlan={(newPlan) => onUpdatePlan(newPlan)}
        currentPlanName={plan.name}
      />

      {/* Detail inspection modal */}
      {inspectExercise && (
        <ExerciseDetailModal
          exercise={{
            id: inspectExercise.exerciseId,
            name: inspectExercise.name,
            target: inspectExercise.target,
            bodyPart: inspectExercise.bodyPart,
            equipment: inspectExercise.equipment,
            gifUrl: inspectExercise.gifUrl,
            instructions: inspectExercise.notes,
          }}
          onClose={() => setInspectExercise(null)}
        />
      )}
    </div>
  );
};
