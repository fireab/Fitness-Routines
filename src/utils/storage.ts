import { WeeklyPlan, WorkoutSessionLog, UserPreferences } from '../types';
import { STARTER_WEEKLY_PLAN } from '../data/defaultPlans';

const PLAN_KEY = 'flexflow_active_weekly_plan';
const LOGS_KEY = 'flexflow_workout_session_logs';
const PREFS_KEY = 'flexflow_user_preferences';

export const DEFAULT_PREFERENCES: UserPreferences = {
  weightUnit: 'kg',
  soundEnabled: true,
  autoStartRestTimer: true,
  defaultRestSeconds: 60,
};

const LOCAL_GIF_MAP: Record<string, string> = {
  '0025': '/gifs/barbell-bench-press.gif',
  '0314': '/gifs/dumbbell-incline-bench-press.gif',
  '0047': '/gifs/dumbbell-incline-bench-press.gif',
  '0091': '/gifs/barbell-overhead-press.gif',
  '0027': '/gifs/barbell-bent-over-row.gif',
  '0334': '/gifs/dumbbell-lateral-raise.gif',
  '0201': '/gifs/cable-pushdown.gif',
  '0652': '/gifs/pull-up.gif',
  '0038': '/gifs/barbell-bent-over-row.gif',
  '0073': '/gifs/cable-seated-row.gif',
  '0861': '/gifs/cable-seated-row.gif',
  '0285': '/gifs/dumbbell-bicep-curl.gif',
  '0310': '/gifs/dumbbell-bicep-curl.gif',
  '0031': '/gifs/barbell-curl.gif',
  '0341': '/gifs/dumbbell-bicep-curl.gif',
  '0043': '/gifs/barbell-squat.gif',
  '0085': '/gifs/barbell-romanian-deadlift.gif',
  '0052': '/gifs/barbell-romanian-deadlift.gif',
  '2287': '/gifs/leg-press.gif',
  '0060': '/gifs/skull-crusher.gif',
  '0251': '/gifs/skull-crusher.gif',
  '0472': '/gifs/hanging-leg-raise.gif',
  '0283': '/gifs/hanging-leg-raise.gif',
  '0464': '/gifs/plank.gif',
  '0468': '/gifs/plank.gif',
  '0662': '/gifs/push-up.gif',
  '0009': '/gifs/push-up.gif',
  '0032': '/gifs/barbell-deadlift.gif',
  '0001': '/gifs/sit-up.gif',
  '0336': '/gifs/dumbbell-lunge.gif',
  '0054': '/gifs/dumbbell-lunge.gif',
};

function repairExerciseGifs(plan: WeeklyPlan): WeeklyPlan {
  let modified = false;
  const updatedDays = { ...plan.days };

  for (const dayKey of Object.keys(updatedDays) as (keyof typeof updatedDays)[]) {
    const day = updatedDays[dayKey];
    if (day && day.exercises) {
      const repairedExercises = day.exercises.map((ex) => {
        // If exercise has a known local replacement or has a broken/placeholder github URL
        const localMatch = LOCAL_GIF_MAP[ex.exerciseId];
        const isBrokenGithub =
          !ex.gifUrl ||
          ex.gifUrl.includes('-v0x_k9c') ||
          ex.gifUrl.includes('-V0tM6Yk') ||
          ex.gifUrl.includes('-P8i91hZ') ||
          ex.gifUrl.includes('-p22830f') ||
          ex.gifUrl.includes('-34e8o4h') ||
          ex.gifUrl.includes('-p2780e0') ||
          ex.gifUrl.includes('-32b0h79') ||
          ex.gifUrl.includes('-194b63e') ||
          ex.gifUrl.includes('-6p568e6') ||
          ex.gifUrl.includes('-a461b40') ||
          ex.gifUrl.includes('-70529d8') ||
          ex.gifUrl.includes('-19d44f6') ||
          ex.gifUrl.includes('-9e32049') ||
          ex.gifUrl.includes('-e9b4009') ||
          ex.gifUrl.includes('-b883c5a') ||
          ex.gifUrl.includes('-b80540d') ||
          ex.gifUrl.includes('-e18ec3f') ||
          ex.gifUrl.includes('-2292f39') ||
          ex.gifUrl.includes('-3839218');

        if (localMatch && (isBrokenGithub || !ex.gifUrl.startsWith('/gifs/'))) {
          modified = true;
          return { ...ex, gifUrl: localMatch };
        }
        return ex;
      });
      updatedDays[dayKey] = { ...day, exercises: repairedExercises };
    }
  }

  if (modified) {
    const repairedPlan = { ...plan, days: updatedDays };
    saveWeeklyPlan(repairedPlan);
    return repairedPlan;
  }
  return plan;
}

export function loadWeeklyPlan(): WeeklyPlan {
  try {
    const raw = localStorage.getItem(PLAN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.days && parsed.days.monday) {
        return repairExerciseGifs(parsed);
      }
    }
  } catch (err) {
    console.error('Failed to parse saved weekly plan from localStorage:', err);
  }
  return repairExerciseGifs(STARTER_WEEKLY_PLAN);
}

export function saveWeeklyPlan(plan: WeeklyPlan): void {
  try {
    const updated = { ...plan, updatedAt: new Date().toISOString() };
    localStorage.setItem(PLAN_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save weekly plan to localStorage:', err);
  }
}

export function loadWorkoutLogs(): WorkoutSessionLog[] {
  try {
    const raw = localStorage.getItem(LOGS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load workout logs:', err);
  }
  return [];
}

export function saveWorkoutLog(log: WorkoutSessionLog): void {
  try {
    const current = loadWorkoutLogs();
    const updated = [log, ...current];
    // Keep up to 200 sessions
    localStorage.setItem(LOGS_KEY, JSON.stringify(updated.slice(0, 200)));
  } catch (err) {
    console.error('Failed to save workout log:', err);
  }
}

export function deleteWorkoutLog(logId: string): void {
  try {
    const current = loadWorkoutLogs();
    const updated = current.filter((l) => l.id !== logId);
    localStorage.setItem(LOGS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to delete workout log:', err);
  }
}

export function loadUserPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
    }
  } catch (err) {
    console.error('Failed to load preferences:', err);
  }
  return DEFAULT_PREFERENCES;
}

export function saveUserPreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (err) {
    console.error('Failed to save preferences:', err);
  }
}

export function exportPlanAsJson(plan: WeeklyPlan): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(plan, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  const fileName = `workout_routine_${plan.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.json`;
  downloadAnchor.setAttribute('download', fileName);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
