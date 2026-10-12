import React, { useState } from 'react';
import { DayOfWeek, Exercise, RoutineExercise, WeeklyPlan, WorkoutSessionLog, UserPreferences } from './types';
import {
  loadWeeklyPlan,
  saveWeeklyPlan,
  loadWorkoutLogs,
  saveWorkoutLog,
  deleteWorkoutLog,
  loadUserPreferences,
  saveUserPreferences,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { UserWorkoutView } from './components/UserWorkoutView';
import { AdminManagerView } from './components/AdminManagerView';
import { WorkoutPlayer } from './components/WorkoutPlayer';
import { WorkoutHistoryView } from './components/WorkoutHistoryView';
import { CheckCircle2, Dumbbell, History, Settings } from 'lucide-react';

function getTodayDayOfWeek(): DayOfWeek {
  const days: DayOfWeek[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  return days[new Date().getDay()];
}

export default function App() {
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(() => loadWeeklyPlan());
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutSessionLog[]>(() => loadWorkoutLogs());
  const [preferences, setPreferences] = useState<UserPreferences>(() => loadUserPreferences());

  // Two main parts: 'user' (default for doing workouts) and 'admin' (for setup & routine configuration)
  const [appMode, setAppMode] = useState<'user' | 'admin'>('user');
  const [userTab, setUserTab] = useState<'workout' | 'history'>('workout');

  const todayDayOfWeek = getTodayDayOfWeek();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(todayDayOfWeek);
  const [activeWorkoutDay, setActiveWorkoutDay] = useState<DayOfWeek | null>(null);

  // Notification toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Persist plan changes
  const handleUpdatePlan = (newPlan: WeeklyPlan) => {
    setWeeklyPlan(newPlan);
    saveWeeklyPlan(newPlan);
  };

  // Persist preferences changes
  const handleUpdatePreferences = (newPrefs: UserPreferences) => {
    setPreferences(newPrefs);
    saveUserPreferences(newPrefs);
  };

  // Start workout from a specific day
  const handleStartWorkout = (day: DayOfWeek) => {
    const routine = weeklyPlan.days[day];
    if (!routine || routine.exercises.length === 0) {
      showToast(`No exercises scheduled for ${day}. Add movements in Setup!`);
      return;
    }
    setActiveWorkoutDay(day);
  };

  // Finish and save workout
  const handleFinishWorkout = (log: WorkoutSessionLog) => {
    saveWorkoutLog(log);
    setWorkoutLogs((prev) => [log, ...prev]);
    setActiveWorkoutDay(null);
    setUserTab('history');
    showToast('Workout crushed! Session logged to history.');
  };

  // Exit workout player
  const handleExitWorkout = () => {
    setActiveWorkoutDay(null);
  };

  // Delete history log
  const handleDeleteLog = (id: string) => {
    deleteWorkoutLog(id);
    setWorkoutLogs((prev) => prev.filter((l) => l.id !== id));
    showToast('Workout log removed.');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950 pb-16 sm:pb-0 overflow-x-hidden">
      {/* Top Header */}
      {!activeWorkoutDay && (
        <Navbar
          currentMode={appMode}
          onSwitchMode={(mode) => setAppMode(mode)}
          userTab={userTab}
          onSelectUserTab={setUserTab}
          isWorkoutInProgress={activeWorkoutDay !== null}
          onResumeWorkout={() => setActiveWorkoutDay(selectedDay)}
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-6">
        {/* If in interactive workout mode (Gym mode) */}
        {activeWorkoutDay ? (
          <WorkoutPlayer
            routine={weeklyPlan.days[activeWorkoutDay]}
            preferences={preferences}
            onFinishWorkout={handleFinishWorkout}
            onExit={handleExitWorkout}
            onUpdatePreferences={handleUpdatePreferences}
          />
        ) : appMode === 'admin' ? (
          /* PART 1: ADMIN / MANAGE PART (For routine setup & configuration) */
          <AdminManagerView
            plan={weeklyPlan}
            onUpdatePlan={handleUpdatePlan}
            onExitAdmin={() => setAppMode('user')}
            activeDay={selectedDay}
            onSelectDay={setSelectedDay}
          />
        ) : (
          /* PART 2: DEFAULT USER PART (For doing daily workouts on mobile) */
          <>
            {userTab === 'workout' && (
              <UserWorkoutView
                plan={weeklyPlan}
                activeDay={selectedDay}
                onSelectDay={setSelectedDay}
                onStartWorkout={handleStartWorkout}
                onOpenAdmin={() => setAppMode('admin')}
                onOpenHistory={() => setUserTab('history')}
                preferences={preferences}
                onUpdatePreferences={handleUpdatePreferences}
                todayDayOfWeek={todayDayOfWeek}
                workoutCount={workoutLogs.length}
              />
            )}

            {userTab === 'history' && (
              <div className="space-y-4">
                <button
                  onClick={() => setUserTab('workout')}
                  className="text-xs text-emerald-400 hover:underline font-bold flex items-center gap-1"
                >
                  ← Back to Today&apos;s Workout
                </button>
                <WorkoutHistoryView
                  logs={workoutLogs}
                  onDeleteLog={handleDeleteLog}
                  onStartRoutineAgain={(day) => {
                    setSelectedDay(day);
                    setUserTab('workout');
                    handleStartWorkout(day);
                  }}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* Mobile Sticky Bottom Navigation Bar (Visible only when not in active workout session) */}
      {!activeWorkoutDay && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800 px-3 py-2 flex items-center justify-around">
          <button
            onClick={() => {
              setAppMode('user');
              setUserTab('workout');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition ${
              appMode === 'user' && userTab === 'workout'
                ? 'text-emerald-400 font-bold'
                : 'text-zinc-400'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="text-[10px]">Workout</span>
          </button>

          <button
            onClick={() => {
              setAppMode('user');
              setUserTab('history');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition ${
              appMode === 'user' && userTab === 'history'
                ? 'text-emerald-400 font-bold'
                : 'text-zinc-400'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[10px]">Logs</span>
          </button>

          <button
            onClick={() => setAppMode('admin')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition ${
              appMode === 'admin' ? 'text-emerald-400 font-bold' : 'text-zinc-400'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[10px]">Setup</span>
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 bg-zinc-900 text-white px-4 py-3 rounded-2xl border border-emerald-500/40 shadow-2xl text-xs font-semibold animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
