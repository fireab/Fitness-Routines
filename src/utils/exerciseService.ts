import { Exercise } from '../types';
import { FALLBACK_EXERCISES } from '../data/fallbackExercises';

let cachedExercises: Exercise[] | null = null;
let isLoadingPromise: Promise<Exercise[]> | null = null;

const CUSTOM_EXERCISES_KEY = 'flexflow_custom_user_exercises';

export function getCustomExercises(): Exercise[] {
  try {
    const raw = localStorage.getItem(CUSTOM_EXERCISES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return [];
}

export function saveCustomExercise(exercise: Exercise): void {
  try {
    const list = getCustomExercises();
    const updated = [exercise, ...list.filter((e) => e.id !== exercise.id)];
    localStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(updated));
    if (cachedExercises) {
      cachedExercises = [exercise, ...cachedExercises.filter((e) => e.id !== exercise.id)];
    }
  } catch (err) {
    console.error('Failed to save custom exercise:', err);
  }
}

const LOCAL_GIF_MAP: Record<string, string> = {
  '0025': '/gifs/barbell-bench-press.gif',
  '0314': '/gifs/dumbbell-incline-bench-press.gif',
  '0091': '/gifs/barbell-overhead-press.gif',
  '0334': '/gifs/dumbbell-lateral-raise.gif',
  '0201': '/gifs/cable-pushdown.gif',
  '0652': '/gifs/pull-up.gif',
  '0027': '/gifs/barbell-bent-over-row.gif',
  '0861': '/gifs/cable-seated-row.gif',
  '0285': '/gifs/dumbbell-bicep-curl.gif',
  '0043': '/gifs/barbell-squat.gif',
  '0085': '/gifs/barbell-romanian-deadlift.gif',
  '2287': '/gifs/leg-press.gif',
  '0472': '/gifs/hanging-leg-raise.gif',
  '0464': '/gifs/plank.gif',
  '0662': '/gifs/push-up.gif',
  '0060': '/gifs/skull-crusher.gif',
  '0032': '/gifs/barbell-deadlift.gif',
  '0001': '/gifs/sit-up.gif',
  '0336': '/gifs/dumbbell-lunge.gif',
  '0031': '/gifs/barbell-curl.gif',
};

export async function fetchAllExercises(): Promise<Exercise[]> {
  if (cachedExercises && cachedExercises.length > 0) {
    return cachedExercises;
  }

  if (isLoadingPromise) {
    return isLoadingPromise;
  }

  isLoadingPromise = (async () => {
    let exercises: Exercise[] = [];
    try {
      const res = await fetch('/data/exercises.json');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          exercises = data.map((ex) => {
            if (LOCAL_GIF_MAP[ex.id]) {
              return { ...ex, gifUrl: LOCAL_GIF_MAP[ex.id] };
            }
            return ex;
          });
        }
      }
    } catch (err) {
      console.warn('Could not load /data/exercises.json, falling back to local dataset', err);
    }

    if (exercises.length === 0) {
      exercises = FALLBACK_EXERCISES;
    }

    // Append custom exercises
    const custom = getCustomExercises();
    const combined = [...custom, ...exercises];

    cachedExercises = combined;
    return combined;
  })();

  return isLoadingPromise;
}

export function filterExercises(
  exercises: Exercise[],
  query: string,
  bodyPart: string,
  equipment: string
): Exercise[] {
  const q = query.trim().toLowerCase();
  const bp = bodyPart.trim().toLowerCase();
  const eq = equipment.trim().toLowerCase();

  return exercises.filter((ex) => {
    // Text search
    if (q) {
      const nameMatch = ex.name.toLowerCase().includes(q);
      const targetMatch = ex.target.toLowerCase().includes(q);
      const bodyPartMatch = ex.bodyPart.toLowerCase().includes(q);
      const eqMatch = ex.equipment.toLowerCase().includes(q);
      const secMatch = ex.secondaryMuscles?.some((m) => m.toLowerCase().includes(q)) ?? false;
      if (!nameMatch && !targetMatch && !bodyPartMatch && !eqMatch && !secMatch) {
        return false;
      }
    }

    // Body part filter
    if (bp && bp !== 'all') {
      if (!ex.bodyPart.toLowerCase().includes(bp) && !ex.target.toLowerCase().includes(bp)) {
        return false;
      }
    }

    // Equipment filter
    if (eq && eq !== 'all') {
      if (!ex.equipment.toLowerCase().includes(eq)) {
        return false;
      }
    }

    return true;
  });
}
