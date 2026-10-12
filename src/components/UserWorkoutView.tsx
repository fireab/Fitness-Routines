import React, { useState } from 'react';
import { DayOfWeek, RoutineExercise, WeeklyPlan, UserPreferences } from '../types';
import { ExerciseGif } from './ExerciseGif';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import {
  Play,
  Calendar,
  Clock,
  Dumbbell,
  Settings,
  Sparkles,
  BedDouble,
  ChevronRight,
  Flame,
  Volume2,
  VolumeX,
  History,
  CheckCircle2,
} from 'lucide-react';

interface Props {
  plan: WeeklyPlan;
  activeDay: DayOfWeek;
  onSelectDay: (day: DayOfWeek) => void;
  onStartWorkout: (day: DayOfWeek) => void;
  onOpenAdmin: () => void;
  onOpenHistory: () => void;
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  todayDayOfWeek: DayOfWeek;
  workoutCount: number;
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

export const UserWorkoutView: React.FC<Props> = ({
  plan,
  activeDay,
  onSelectDay,
  onStartWorkout,
  onOpenAdmin,
  onOpenHistory,
  preferences,
  onUpdatePreferences,
  todayDayOfWeek,
  workoutCount,
}) => {
  const [inspectExercise, setInspectExercise] = useState<RoutineExercise | null>(null);

  const currentDayData = plan.days[activeDay];
  const isToday = activeDay === todayDayOfWeek;

  // Calculate estimated total sets & time for current day
  const totalSets = currentDayData.exercises.reduce((sum, e) => sum + e.sets, 0);
  const estimatedMinutes = Math.round(
    currentDayData.exercises.reduce((sum, e) => sum + e.sets * (e.restSeconds + 45), 0) / 60
  );

  return (
    <div className="max-w-xl mx-auto space-y-4 pb-24 px-1">
      {/* Clean Day Headline */}
      <div className="flex items-center justify-between px-1 pt-1 pb-0.5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            {isToday ? "Today's Training Plan" : "Weekly Schedule"}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white capitalize leading-tight">
            {DAYS.find((d) => d.key === activeDay)?.label}
          </h2>
        </div>

        <button
          onClick={onOpenAdmin}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white font-bold text-xs transition active:scale-95"
        >
          <Settings className="w-3.5 h-3.5 text-emerald-400" />
          <span>Edit Routine</span>
        </button>
      </div>

      {/* 7-Day Side-Scrollable / Responsive Day Strip */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-2xl p-2 shadow-md">
        <div className="flex sm:grid sm:grid-cols-7 gap-1.5 overflow-x-auto scrollbar-none pb-0.5 flex-nowrap">
          {DAYS.map(({ key, short }) => {
            const dayData = plan.days[key];
            const isSelected = activeDay === key;
            const isCurrentDay = todayDayOfWeek === key;
            const count = dayData.exercises.length;
            const isRest = dayData.isRestDay;

            return (
              <button
                key={key}
                onClick={() => onSelectDay(key)}
                className={`py-2 px-2.5 sm:px-1 rounded-xl transition flex flex-col items-center justify-center text-center relative shrink-0 min-w-[46px] sm:min-w-0 flex-1 active:scale-95 ${
                  isSelected
                    ? 'bg-emerald-500 text-zinc-950 font-black shadow-md shadow-emerald-500/25 scale-[1.02]'
                    : isCurrentDay
                    ? 'bg-zinc-800 text-emerald-300 font-bold border border-emerald-500/40'
                    : 'bg-zinc-950/60 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                {isCurrentDay && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-1 right-1"></span>
                )}
                <span className="text-[11px] font-bold uppercase">{short}</span>
                <span className="text-[9px] mt-0.5 opacity-90 font-medium">
                  {isRest ? 'Rest' : count > 0 ? `${count}ex` : '-'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Routine Card for the Selected Day */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {isToday ? 'Scheduled for Today' : `${DAYS.find((d) => d.key === activeDay)?.label}`}
            </span>

            {isToday && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                TODAY
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {currentDayData.title}
          </h2>

          {currentDayData.notes && (
            <p className="text-xs text-zinc-400 italic pt-0.5 line-clamp-2">
              &quot;{currentDayData.notes}&quot;
            </p>
          )}
        </div>

        {/* Quick summary stats pills */}
        {!currentDayData.isRestDay && currentDayData.exercises.length > 0 && (
          <div className="flex items-center gap-2 pt-1 text-xs">
            <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-300">
              <Dumbbell className="w-3.5 h-3.5 text-blue-400" />
              <span>
                <strong className="text-white">{currentDayData.exercises.length}</strong> Moves
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                <strong className="text-white">{totalSets}</strong> Total Sets
              </span>
            </div>

            {estimatedMinutes > 0 && (
              <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  ~<strong className="text-white">{estimatedMinutes}</strong>m
                </span>
              </div>
            )}
          </div>
        )}

        {/* Big Mobile Start Workout CTA */}
        {currentDayData.isRestDay ? (
          <div className="py-6 px-4 bg-zinc-950/60 rounded-2xl border border-blue-500/20 text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mx-auto">
              <BedDouble className="w-6 h-6 stroke-1" />
            </div>
            <h3 className="text-base font-bold text-white">Active Rest &amp; Recovery Day</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Time for muscles to repair. Go for an easy walk, stretch, or hydrate.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenAdmin}
                className="text-xs text-zinc-400 hover:text-white underline font-medium"
              >
                Change this day in Routine Setup
              </button>
            </div>
          </div>
        ) : currentDayData.exercises.length === 0 ? (
          <div className="py-6 px-4 bg-zinc-950/60 rounded-2xl border border-zinc-800 text-center space-y-3">
            <p className="text-xs text-zinc-400">No exercises configured for this day yet.</p>
            <button
              onClick={onOpenAdmin}
              className="px-4 py-2 bg-emerald-500 text-zinc-950 font-bold text-xs rounded-xl shadow-md"
            >
              Add Exercises in Setup
            </button>
          </div>
        ) : (
          <button
            onClick={() => onStartWorkout(activeDay)}
            className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-base transition shadow-xl shadow-emerald-500/30 flex items-center justify-center gap-2.5 active:scale-[0.98]"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>START {isToday ? "TODAY'S" : activeDay.toUpperCase()} WORKOUT</span>
          </button>
        )}
      </div>

      {/* Movement List Header */}
      {!currentDayData.isRestDay && currentDayData.exercises.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Today&apos;s Movements ({currentDayData.exercises.length})
            </h3>
            <span className="text-[11px] text-zinc-400">Tap card for animated guide</span>
          </div>

          {/* Cards optimized for Mobile finger tapping */}
          <div className="space-y-2.5">
            {currentDayData.exercises.map((exercise, index) => (
              <div
                key={exercise.id}
                onClick={() => setInspectExercise(exercise)}
                className="bg-zinc-900/90 border border-zinc-800/90 rounded-2xl p-3 sm:p-3.5 hover:border-zinc-700 transition flex items-center gap-3 cursor-pointer shadow-md active:bg-zinc-850"
              >
                {/* Number index */}
                <span className="text-xs font-black text-zinc-500 w-5 text-center">
                  #{index + 1}
                </span>

                {/* Animated GIF demonstration thumbnail */}
                <div className="w-16 h-16 rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden flex items-center justify-center shrink-0 p-0.5">
                  <ExerciseGif
                    gifUrl={exercise.gifUrl}
                    exerciseId={exercise.exerciseId}
                    name={exercise.name}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>

                {/* Movement Info */}
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-white capitalize truncate leading-snug">
                    {exercise.name}
                  </h4>

                  <div className="flex flex-wrap items-center gap-1.5 mt-1">
                    <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 capitalize">
                      {exercise.sets} sets × {exercise.reps}
                    </span>

                    <span className="text-[10px] text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800/80">
                      {exercise.restSeconds}s rest
                    </span>

                    {exercise.targetWeight && (
                      <span className="text-[10px] text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 font-semibold">
                        {exercise.targetWeight}
                      </span>
                    )}
                  </div>

                  {exercise.notes && (
                    <p className="text-[10px] text-zinc-400 italic truncate mt-1">
                      {exercise.notes}
                    </p>
                  )}
                </div>

                {/* Chevron */}
                <div className="text-zinc-500 pr-1">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating or bottom setup shortcut banner */}
      <div className="pt-4">
        <div className="bg-zinc-900/60 border border-dashed border-zinc-800 rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-white">Need to customize this routine?</h4>
            <p className="text-[11px] text-zinc-400">
              Add movements, change sets, reps or rest timers in Setup.
            </p>
          </div>
          <button
            onClick={onOpenAdmin}
            className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-400 font-bold text-xs shrink-0 flex items-center gap-1.5 border border-zinc-700"
          >
            <Settings className="w-3.5 h-3.5" />
            Routine Setup
          </button>
        </div>
      </div>

      {/* Guide detail modal */}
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
          dayTitle={currentDayData.title}
        />
      )}
    </div>
  );
};
