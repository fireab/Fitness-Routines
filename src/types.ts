export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface Exercise {
  id: string;
  name: string;
  target: string;
  bodyPart: string;
  equipment: string;
  secondaryMuscles?: string[];
  gifUrl: string;
  instructions?: string;
}

export interface RoutineExercise {
  id: string; // Unique instance ID in routine
  exerciseId: string;
  name: string;
  gifUrl: string;
  target: string;
  bodyPart: string;
  equipment: string;
  sets: number;
  reps: string;
  restSeconds: number;
  targetWeight?: string;
  notes?: string;
}

export interface DayRoutine {
  day: DayOfWeek;
  title: string;
  isRestDay: boolean;
  exercises: RoutineExercise[];
  notes?: string;
}

export interface WeeklyPlan {
  id: string;
  name: string;
  days: Record<DayOfWeek, DayRoutine>;
  createdAt: string;
  updatedAt: string;
}

export interface LoggedSet {
  setNumber: number;
  reps: string;
  weight: string;
  completed: boolean;
  completedAt?: string;
}

export interface LoggedExercise {
  exerciseId: string;
  name: string;
  gifUrl: string;
  target: string;
  sets: LoggedSet[];
}

export interface WorkoutSessionLog {
  id: string;
  date: string;
  dayOfWeek: DayOfWeek;
  routineTitle: string;
  durationSeconds: number;
  exercises: LoggedExercise[];
  totalSetsCompleted: number;
  totalSetsPlanned: number;
  notes?: string;
}

export interface UserPreferences {
  weightUnit: 'kg' | 'lbs';
  soundEnabled: boolean;
  autoStartRestTimer: boolean;
  defaultRestSeconds: number;
}
