import React, { useState, useEffect, useRef } from 'react';
import { DayRoutine, LoggedExercise, LoggedSet, WorkoutSessionLog, UserPreferences } from '../types';
import { WorkoutCompleteModal } from './WorkoutCompleteModal';
import { ExerciseGif } from './ExerciseGif';
import { playCountdownPip, playRestCompleteSound, playSetDoneSound } from '../utils/audio';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  X,
  Plus,
  Minus,
  FastForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Target,
  Dumbbell,
  Play,
} from 'lucide-react';

interface Props {
  routine: DayRoutine;
  preferences: UserPreferences;
  onFinishWorkout: (log: WorkoutSessionLog) => void;
  onExit: () => void;
  onUpdatePreferences: (prefs: UserPreferences) => void;
}

export const WorkoutPlayer: React.FC<Props> = ({
  routine,
  preferences,
  onFinishWorkout,
  onExit,
  onUpdatePreferences,
}) => {
  // Workout elapsed time timer
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Active exercise index
  const [currentExIndex, setCurrentExIndex] = useState(0);

  // State of all logged sets per exercise
  const [loggedExercises, setLoggedExercises] = useState<LoggedExercise[]>(() => {
    return routine.exercises.map((ex) => {
      const sets: LoggedSet[] = Array.from({ length: ex.sets }, (_, i) => ({
        setNumber: i + 1,
        reps: ex.reps,
        weight: ex.targetWeight || '',
        completed: false,
      }));
      return {
        exerciseId: ex.exerciseId,
        name: ex.name,
        gifUrl: ex.gifUrl,
        target: ex.target,
        sets,
      };
    });
  });

  // Rest timer state
  const [restRemaining, setRestRemaining] = useState<number | null>(null);
  const [restTotal, setRestTotal] = useState<number>(60);
  const [isRestPaused, setIsRestPaused] = useState(false);

  // Show complete modal
  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);

  // Sound preference ref for timers
  const soundEnabledRef = useRef(preferences.soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = preferences.soundEnabled;
  }, [preferences.soundEnabled]);

  // Overall workout stopwatch
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Rest countdown interval
  useEffect(() => {
    if (restRemaining === null || isRestPaused) return;

    if (restRemaining <= 0) {
      if (soundEnabledRef.current) {
        playRestCompleteSound();
      }
      setRestRemaining(null);
      return;
    }

    const interval = setInterval(() => {
      setRestRemaining((prev) => {
        if (prev === null) return null;
        const next = prev - 1;

        // Play countdown pips at 3, 2, 1
        if (next > 0 && next <= 3 && soundEnabledRef.current) {
          playCountdownPip();
        }

        if (next <= 0) {
          if (soundEnabledRef.current) {
            playRestCompleteSound();
          }
          return null;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [restRemaining, isRestPaused]);

  const activeMovement = routine.exercises[currentExIndex];
  const activeLoggedMovement = loggedExercises[currentExIndex];

  // Calculate overall stats
  const totalSetsPlanned = loggedExercises.reduce((sum, e) => sum + e.sets.length, 0);
  const totalSetsCompleted = loggedExercises.reduce(
    (sum, e) => sum + e.sets.filter((s) => s.completed).length,
    0
  );
  const completionPercent =
    totalSetsPlanned > 0 ? Math.round((totalSetsCompleted / totalSetsPlanned) * 100) : 0;

  // Toggle set completed
  const handleToggleSet = (setIndex: number) => {
    const updated = [...loggedExercises];
    const targetSet = updated[currentExIndex].sets[setIndex];
    const willBeCompleted = !targetSet.completed;

    targetSet.completed = willBeCompleted;
    if (willBeCompleted) {
      targetSet.completedAt = new Date().toISOString();
      if (preferences.soundEnabled) {
        playSetDoneSound();
      }

      // Start rest timer
      if (preferences.autoStartRestTimer && activeMovement) {
        const restSec = activeMovement.restSeconds || preferences.defaultRestSeconds || 60;
        setRestTotal(restSec);
        setRestRemaining(restSec);
        setIsRestPaused(false);
      }
    } else {
      // If unchecked, cancel rest timer
      setRestRemaining(null);
    }

    setLoggedExercises(updated);
  };

  // Modify weight / reps in active set
  const handleUpdateSetLog = (
    setIndex: number,
    field: 'reps' | 'weight',
    value: string
  ) => {
    const updated = [...loggedExercises];
    updated[currentExIndex].sets[setIndex][field] = value;
    setLoggedExercises(updated);
  };

  // Rest Timer Adjustments
  const handleAddRestTime = (seconds: number) => {
    setRestRemaining((prev) => (prev ? prev + seconds : seconds));
    setRestTotal((prev) => prev + seconds);
  };

  const handleSkipRest = () => {
    setRestRemaining(null);
  };

  // Format stopwatch time (mm:ss or hh:mm:ss)
  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
    }
    return `${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  // Finish Workout
  const handleOpenCompleteModal = () => {
    setIsCompleteModalOpen(true);
  };

  const handleSaveAndExit = (notes: string) => {
    const log: WorkoutSessionLog = {
      id: `wlog-${Date.now()}`,
      date: new Date().toISOString(),
      dayOfWeek: routine.day,
      routineTitle: routine.title,
      durationSeconds: elapsedSeconds,
      exercises: loggedExercises,
      totalSetsCompleted,
      totalSetsPlanned,
      notes: notes.trim() || undefined,
    };
    onFinishWorkout(log);
  };

  if (!activeMovement || !activeLoggedMovement) {
    return (
      <div className="p-8 text-center text-zinc-400">
        <p>No exercises in this workout.</p>
        <button
          onClick={onExit}
          className="mt-4 px-4 py-2 bg-zinc-800 rounded-xl text-white text-sm"
        >
          Return to Planner
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24">
      {/* Top Header Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 sm:p-4 shadow-xl flex items-center justify-between gap-2">
        {/* Left: Routine info */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={onExit}
            className="p-2 text-zinc-400 hover:text-white rounded-xl bg-zinc-800 hover:bg-zinc-750 shrink-0 transition active:scale-95"
            title="Exit workout player"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="min-w-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 block truncate">
              {routine.day} • Live Guide
            </span>
            <h2 className="text-xs sm:text-sm md:text-base font-black text-white truncate max-w-[130px] sm:max-w-xs">
              {routine.title}
            </h2>
          </div>
        </div>

        {/* Right: Stopwatch + Sound + Finish CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 rounded-xl border border-zinc-800 text-white font-mono text-xs sm:text-sm font-bold shadow-inner">
            <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{formatTime(elapsedSeconds)}</span>
          </div>

          <button
            onClick={() =>
              onUpdatePreferences({
                ...preferences,
                soundEnabled: !preferences.soundEnabled,
              })
            }
            className="p-1.5 sm:p-2 text-zinc-400 hover:text-white rounded-xl bg-zinc-800 hover:bg-zinc-700 transition active:scale-95"
            title={preferences.soundEnabled ? 'Mute sound cues' : 'Enable sound cues'}
          >
            {preferences.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-zinc-500" />
            )}
          </button>

          <button
            onClick={handleOpenCompleteModal}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs sm:text-sm rounded-xl transition shadow-md shadow-emerald-500/20 active:scale-95 whitespace-nowrap"
          >
            Finish
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="font-medium">
            Exercise {currentExIndex + 1} of {routine.exercises.length}:{' '}
            <strong className="text-white capitalize">{activeMovement.name}</strong>
          </span>
          <span className="font-bold text-emerald-400">
            {totalSetsCompleted} / {totalSetsPlanned} Sets ({completionPercent}%)
          </span>
        </div>
        <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-800">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Main Guided Movement Card & Visual GIF */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Animated GIF & Movement Guidance (7 cols) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col shadow-xl">
          {/* Animated Demonstration */}
          <div className="relative bg-zinc-950 flex items-center justify-center min-h-[300px] sm:min-h-[360px] p-4 border-b border-zinc-800">
            <ExerciseGif
              gifUrl={activeMovement.gifUrl}
              exerciseId={activeMovement.exerciseId}
              name={activeMovement.name}
              className="max-h-[340px] w-auto"
              imgClassName="max-h-[340px] w-auto object-contain rounded-xl"
            />

            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur px-3 py-1 rounded-lg text-xs font-semibold text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Guide
            </div>

            {/* Exercise Navigation Arrows */}
            <div className="absolute inset-y-0 left-2 flex items-center">
              <button
                disabled={currentExIndex === 0}
                onClick={() => setCurrentExIndex((i) => Math.max(0, i - 1))}
                className="p-2 rounded-full bg-black/60 hover:bg-black/90 text-white disabled:opacity-20 transition border border-zinc-700/50"
                title="Previous exercise"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-2 flex items-center">
              <button
                disabled={currentExIndex === routine.exercises.length - 1}
                onClick={() =>
                  setCurrentExIndex((i) => Math.min(routine.exercises.length - 1, i + 1))
                }
                className="p-2 rounded-full bg-black/60 hover:bg-black/90 text-white disabled:opacity-20 transition border border-zinc-700/50"
                title="Next exercise"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Movement Details & Form cues */}
          <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white capitalize">
                  {activeMovement.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 capitalize">
                    {activeMovement.target}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-zinc-800 text-zinc-300 capitalize">
                    {activeMovement.equipment}
                  </span>
                </div>
              </div>

              {activeMovement.notes && (
                <div className="mt-3 p-3 bg-zinc-950/80 rounded-xl border border-zinc-800/80 text-xs text-zinc-300">
                  <strong className="text-emerald-400">Personal Cues:</strong>{' '}
                  {activeMovement.notes}
                </div>
              )}
            </div>

            {/* Quick switcher tabs between all exercises */}
            <div className="pt-3 border-t border-zinc-800/80">
              <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wide block mb-1.5">
                Workout Sequence:
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {routine.exercises.map((ex, i) => {
                  const isDone = loggedExercises[i]?.sets.every((s) => s.completed);
                  const isCurrent = currentExIndex === i;
                  return (
                    <button
                      key={ex.id}
                      onClick={() => setCurrentExIndex(i)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-emerald-500 text-zinc-950 font-bold shadow-md shadow-emerald-500/20'
                          : isDone
                          ? 'bg-zinc-800/90 text-emerald-400 border border-emerald-500/30'
                          : 'bg-zinc-800/50 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3 h-3" />}
                      <span>
                        {i + 1}. {ex.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Set-by-Set Logging & Live Rest Timer (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Rest Timer Banner / Card */}
          {restRemaining !== null ? (
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-2 border-emerald-500/60 rounded-2xl p-5 shadow-2xl space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-400 animate-spin" />
                  Rest Timer Active
                </span>
                <span className="text-xs text-zinc-400">Total: {restTotal}s</span>
              </div>

              {/* Big Countdown Display */}
              <div className="text-center py-2">
                <div className="text-5xl sm:text-6xl font-black text-white font-mono tracking-tight text-emerald-300">
                  {formatTime(restRemaining)}
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Breathe, recover &amp; prepare for your next set
                </p>
              </div>

              {/* Rest Timer Quick Adjustment Buttons */}
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAddRestTime(30)}
                  className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition flex items-center justify-center gap-1"
                >
                  <Plus className="w-3 h-3" /> 30s
                </button>
                <button
                  type="button"
                  onClick={() => handleAddRestTime(-15)}
                  className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition flex items-center justify-center gap-1"
                >
                  <Minus className="w-3 h-3" /> 15s
                </button>
                <button
                  type="button"
                  onClick={() => setIsRestPaused((p) => !p)}
                  className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-bold text-xs transition"
                >
                  {isRestPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={handleSkipRest}
                  className="py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs transition flex items-center justify-center gap-1 border border-emerald-500/30"
                >
                  <FastForward className="w-3 h-3" /> Skip
                </button>
              </div>
            </div>
          ) : (
            /* Manual Rest Timer Trigger */
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Rest Timer
                  </h4>
                  <p className="text-[11px] text-zinc-400">
                    Preset: {activeMovement.restSeconds} seconds
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const sec = activeMovement.restSeconds || 60;
                  setRestTotal(sec);
                  setRestRemaining(sec);
                  setIsRestPaused(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition border border-zinc-700 flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400 fill-current" />
                Start Rest
              </button>
            </div>
          )}

          {/* Sets Tracker Table */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div>
                <h4 className="text-sm font-bold text-white">Log Sets for This Movement</h4>
                <p className="text-[11px] text-zinc-400">
                  Target: {activeMovement.sets} sets × {activeMovement.reps} reps
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-400">
                {activeLoggedMovement.sets.filter((s) => s.completed).length} /{' '}
                {activeLoggedMovement.sets.length} done
              </span>
            </div>

            {/* Set Rows */}
            <div className="space-y-2.5">
              {activeLoggedMovement.sets.map((set, sIndex) => (
                <div
                  key={sIndex}
                  className={`p-3 sm:p-3.5 rounded-2xl border transition flex items-center justify-between gap-2.5 ${
                    set.completed
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                        set.completed
                          ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                          : 'bg-zinc-850 text-zinc-300 border border-zinc-750'
                      }`}
                    >
                      {set.setNumber}
                    </span>

                    {/* Weight Input */}
                    <div className="flex items-center gap-1 bg-zinc-900/80 px-2 py-1 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold">Wt</span>
                      <input
                        type="text"
                        value={set.weight}
                        onChange={(e) => handleUpdateSetLog(sIndex, 'weight', e.target.value)}
                        placeholder={preferences.weightUnit}
                        className="w-14 sm:w-16 bg-transparent text-xs font-black text-center text-white focus:outline-none"
                      />
                    </div>

                    {/* Reps Input */}
                    <div className="flex items-center gap-1 bg-zinc-900/80 px-2 py-1 rounded-xl border border-zinc-800">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold">Reps</span>
                      <input
                        type="text"
                        value={set.reps}
                        onChange={(e) => handleUpdateSetLog(sIndex, 'reps', e.target.value)}
                        className="w-12 sm:w-14 bg-transparent text-xs font-black text-center text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Complete Button - Big finger-friendly touch target */}
                  <button
                    type="button"
                    onClick={() => handleToggleSet(sIndex)}
                    className={`py-2 px-3.5 sm:px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 shrink-0 active:scale-95 ${
                      set.completed
                        ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/25'
                        : 'bg-zinc-800 hover:bg-zinc-750 text-zinc-200 border border-zinc-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                    <span>{set.completed ? 'Done' : 'Check'}</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Advance to next movement shortcut */}
            {currentExIndex < routine.exercises.length - 1 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentExIndex((i) => i + 1)}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold transition flex items-center justify-center gap-2 border border-zinc-750"
                >
                  <span>Next Exercise: {routine.exercises[currentExIndex + 1].name}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <WorkoutCompleteModal
        isOpen={isCompleteModalOpen}
        log={{
          id: `wlog-${Date.now()}`,
          date: new Date().toISOString(),
          dayOfWeek: routine.day,
          routineTitle: routine.title,
          durationSeconds: elapsedSeconds,
          exercises: loggedExercises,
          totalSetsCompleted,
          totalSetsPlanned,
        }}
        onSaveAndExit={handleSaveAndExit}
        onDiscard={onExit}
      />
    </div>
  );
};
