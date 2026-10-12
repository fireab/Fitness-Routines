import React, { useState } from 'react';
import { DayOfWeek, RoutineExercise, WeeklyPlan } from '../types';
import { ExerciseSearchModal } from './ExerciseSearchModal';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { RoutineTemplatesModal } from './RoutineTemplatesModal';
import { ExerciseGif } from './ExerciseGif';
import { exportPlanAsJson } from '../utils/storage';
import {
  Calendar,
  Play,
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
} from 'lucide-react';

interface Props {
  plan: WeeklyPlan;
  onUpdatePlan: (plan: WeeklyPlan) => void;
  onStartWorkout: (day: DayOfWeek) => void;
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

export const WeeklyPlanner: React.FC<Props> = ({
  plan,
  onUpdatePlan,
  onStartWorkout,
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
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Top Banner / Routine Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Active Weekly Schedule
            </span>
            <span className="text-xs text-zinc-500">•</span>
            <span className="text-xs text-zinc-400">Customizable</span>
          </div>

          <div className="flex items-center gap-2">
            {editingTitle ? (
              <input
                type="text"
                value={plan.name}
                autoFocus
                onBlur={() => setEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
                onChange={(e) => onUpdatePlan({ ...plan, name: e.target.value })}
                className="text-xl sm:text-2xl font-black text-white bg-zinc-950 border border-emerald-500 rounded-lg px-2.5 py-1 focus:outline-none"
              />
            ) : (
              <h1
                onClick={() => setEditingTitle(true)}
                className="text-xl sm:text-2xl font-black text-white flex items-center gap-2 cursor-pointer hover:text-emerald-300 transition group"
                title="Click to rename program"
              >
                {plan.name}
                <Edit3 className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition" />
              </h1>
            )}
          </div>
          <p className="text-xs text-zinc-400">
            Tailor sets, reps, rest timers, and movement variations for each day of the week.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsTemplatesOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl transition border border-zinc-700/60"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Preset Splits
          </button>

          <button
            onClick={() => exportPlanAsJson(plan)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl transition border border-zinc-700/60"
            title="Download JSON routine file"
          >
            <Download className="w-3.5 h-3.5 text-blue-400" />
            Export
          </button>

          <label
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl transition border border-zinc-700/60 cursor-pointer"
            title="Import routine JSON"
          >
            <Upload className="w-3.5 h-3.5 text-purple-400" />
            Import
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>
      </div>

      {/* 7-Day Week Navigation Bar */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
        {DAYS.map(({ key, label, short }) => {
          const dayData = plan.days[key];
          const isSelected = activeDay === key;
          const count = dayData.exercises.length;
          const isRest = dayData.isRestDay;

          return (
            <button
              key={key}
              onClick={() => onSelectDay(key)}
              className={`p-2 sm:p-3.5 rounded-xl border transition text-left flex flex-col justify-between min-h-[78px] sm:min-h-[92px] ${
                isSelected
                  ? 'bg-zinc-800/90 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                  : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/40'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-xs font-bold sm:hidden ${
                    isSelected ? 'text-emerald-400' : 'text-zinc-400'
                  }`}
                >
                  {short}
                </span>
                <span
                  className={`text-xs font-bold hidden sm:inline ${
                    isSelected ? 'text-emerald-400' : 'text-zinc-300'
                  }`}
                >
                  {label}
                </span>

                {isRest ? (
                  <span className="w-2 h-2 rounded-full bg-blue-400/80"></span>
                ) : count > 0 ? (
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                ) : null}
              </div>

              <div className="mt-1">
                {isRest ? (
                  <span className="text-[10px] font-semibold text-blue-400/90 uppercase tracking-tight">
                    Rest
                  </span>
                ) : (
                  <div className="text-[11px] sm:text-xs font-medium text-zinc-300">
                    <span className="font-bold text-white">{count}</span>{' '}
                    <span className="text-zinc-500 text-[10px] hidden sm:inline">movs</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Day Card & Exercise Editor */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-6">
        {/* Day Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {DAYS.find((d) => d.key === activeDay)?.label} Routine
              </span>
            </div>

            <input
              type="text"
              value={currentDayData.title}
              onChange={(e) => updateActiveDayData((d) => ({ ...d, title: e.target.value }))}
              placeholder="e.g. Push - Chest, Shoulders & Triceps"
              className="text-lg sm:text-2xl font-bold text-white bg-transparent border-b border-transparent hover:border-zinc-700 focus:border-emerald-500 focus:outline-none w-full max-w-lg transition py-0.5"
            />

            <input
              type="text"
              value={currentDayData.notes || ''}
              onChange={(e) => updateActiveDayData((d) => ({ ...d, notes: e.target.value }))}
              placeholder="Add day notes or focus cues (e.g. Warm up rotator cuffs, heavy bench focus)..."
              className="text-xs text-zinc-400 bg-transparent border-b border-transparent hover:border-zinc-800 focus:border-zinc-700 focus:outline-none w-full max-w-xl py-0.5"
            />
          </div>

          {/* Quick Header Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleToggleRestDay}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition border ${
                currentDayData.isRestDay
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 border-zinc-700/60'
              }`}
            >
              <BedDouble className="w-4 h-4" />
              {currentDayData.isRestDay ? 'Rest Day Active' : 'Mark as Rest Day'}
            </button>

            {!currentDayData.isRestDay && currentDayData.exercises.length > 0 && (
              <button
                onClick={() => onStartWorkout(activeDay)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/25 active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Workout Now
              </button>
            )}
          </div>
        </div>

        {/* Content of Day */}
        {currentDayData.isRestDay ? (
          <div className="py-12 px-6 flex flex-col items-center justify-center text-center bg-zinc-950/40 rounded-2xl border border-zinc-800/60 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <BedDouble className="w-8 h-8 stroke-1" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-lg font-bold text-white">Scheduled Rest &amp; Recovery Day</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Muscles grow and repair while resting. Take this time for proper sleep, nutrition, and mobility.
              </p>
            </div>
            <button
              onClick={handleToggleRestDay}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
            >
              Switch to Training Day
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* List of exercises */}
            {currentDayData.exercises.length === 0 ? (
              <div className="py-14 px-6 flex flex-col items-center justify-center text-center bg-zinc-950/40 rounded-2xl border border-dashed border-zinc-800 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Plus className="w-7 h-7" />
                </div>
                <div className="max-w-sm space-y-1">
                  <h3 className="text-base font-bold text-white">No Exercises in this Routine Yet</h3>
                  <p className="text-xs text-zinc-400">
                    Search from 1,300+ open-source movements with animated GIF guidance or create your own custom movement.
                  </p>
                </div>
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition shadow-lg shadow-emerald-500/20"
                >
                  <Plus className="w-4 h-4" />
                  Add First Exercise
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {currentDayData.exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className="group bg-zinc-950/70 border border-zinc-800/90 rounded-2xl p-4 hover:border-zinc-700 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    {/* Left: Reorder buttons + Animated GIF thumbnail + Title */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {/* Up/Down buttons */}
                      <div className="flex flex-col gap-1 text-zinc-600">
                        <button
                          disabled={index === 0}
                          onClick={() => handleMoveExercise(index, 'up')}
                          className="p-1 hover:text-white disabled:opacity-20 disabled:hover:text-zinc-600"
                          title="Move up"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                          disabled={index === currentDayData.exercises.length - 1}
                          onClick={() => handleMoveExercise(index, 'down')}
                          className="p-1 hover:text-white disabled:opacity-20 disabled:hover:text-zinc-600"
                          title="Move down"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Animated GIF demonstration thumbnail */}
                      <div
                        onClick={() => setInspectExercise(exercise)}
                        className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer group-hover:border-emerald-500/40 transition"
                        title="Click to view animated guide"
                      >
                        <ExerciseGif
                          gifUrl={exercise.gifUrl}
                          exerciseId={exercise.exerciseId}
                          name={exercise.name}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-contain p-0.5"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white pointer-events-none">
                          <Info className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Movement info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-zinc-500">#{index + 1}</span>
                          <h4
                            onClick={() => setInspectExercise(exercise)}
                            className="text-sm sm:text-base font-bold text-white capitalize truncate cursor-pointer hover:text-emerald-400 transition"
                          >
                            {exercise.name}
                          </h4>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-1">
                          <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 capitalize">
                            {exercise.target || exercise.bodyPart}
                          </span>
                          <span className="text-[11px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded capitalize">
                            {exercise.equipment}
                          </span>
                        </div>

                        {exercise.notes && (
                          <p className="text-[11px] text-zinc-400 italic truncate mt-1">
                            &quot;{exercise.notes}&quot;
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Middle: Custom Sets, Reps, Rest Timer, Weight */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800/80">
                      {/* Sets */}
                      <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800">
                        <Layers className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-[11px] text-zinc-400 font-medium">Sets:</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              handleUpdateExercise(exercise.id, {
                                sets: Math.max(1, exercise.sets - 1),
                              })
                            }
                            className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold text-white min-w-[16px] text-center">
                            {exercise.sets}
                          </span>
                          <button
                            onClick={() =>
                              handleUpdateExercise(exercise.id, {
                                sets: Math.min(10, exercise.sets + 1),
                              })
                            }
                            className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Reps */}
                      <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800">
                        <Repeat className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[11px] text-zinc-400 font-medium">Reps:</span>
                        <input
                          type="text"
                          value={exercise.reps}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, { reps: e.target.value })
                          }
                          className="w-14 bg-zinc-900 border border-zinc-700 rounded px-1.5 py-0.5 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      {/* Rest Timer */}
                      <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-[11px] text-zinc-400 font-medium">Rest:</span>
                        <select
                          value={exercise.restSeconds}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, {
                              restSeconds: Number(e.target.value),
                            })
                          }
                          className="bg-zinc-900 border border-zinc-700 rounded px-1.5 py-0.5 text-xs text-white font-bold focus:outline-none focus:border-emerald-500"
                        >
                          <option value={30}>30s</option>
                          <option value={45}>45s</option>
                          <option value={60}>60s (1m)</option>
                          <option value={90}>90s (1.5m)</option>
                          <option value={120}>120s (2m)</option>
                          <option value={180}>180s (3m)</option>
                          <option value={240}>240s (4m)</option>
                        </select>
                      </div>

                      {/* Target Weight */}
                      <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800">
                        <span className="text-[11px] text-zinc-400 font-medium">Weight:</span>
                        <input
                          type="text"
                          placeholder="Optional"
                          value={exercise.targetWeight || ''}
                          onChange={(e) =>
                            handleUpdateExercise(exercise.id, { targetWeight: e.target.value })
                          }
                          className="w-16 bg-zinc-900 border border-zinc-700 rounded px-1.5 py-0.5 text-xs text-white font-bold text-center focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        onClick={() => handleDuplicateExercise(index)}
                        className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
                        title="Duplicate movement"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDeleteExercise(exercise.id)}
                        className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-800 transition"
                        title="Delete movement"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Actions */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-750 text-white font-semibold text-xs sm:text-sm transition border border-zinc-700 shadow-sm"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                Add More Movements to {DAYS.find((d) => d.key === activeDay)?.label}
              </button>

              {/* Copy day to another day dropdown */}
              {currentDayData.exercises.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500">Copy this routine to:</span>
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
