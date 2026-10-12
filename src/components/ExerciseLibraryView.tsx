import React, { useState, useEffect, useMemo } from 'react';
import { Exercise, DayOfWeek } from '../types';
import { fetchAllExercises, filterExercises } from '../utils/exerciseService';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { ExerciseGif } from './ExerciseGif';
import {
  Search,
  Filter,
  Dumbbell,
  Plus,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react';

interface Props {
  onAddExerciseToDay: (exercise: Exercise, day: DayOfWeek) => void;
}

const BODY_PARTS = [
  { id: 'all', label: 'All Muscles' },
  { id: 'chest', label: 'Chest' },
  { id: 'back', label: 'Back' },
  { id: 'shoulders', label: 'Shoulders' },
  { id: 'upper arms', label: 'Arms' },
  { id: 'upper legs', label: 'Legs & Quads' },
  { id: 'waist', label: 'Core / Abs' },
  { id: 'cardio', label: 'Cardio' },
];

const EQUIPMENTS = [
  { id: 'all', label: 'All Equipment' },
  { id: 'barbell', label: 'Barbell' },
  { id: 'dumbbell', label: 'Dumbbell' },
  { id: 'cable', label: 'Cable' },
  { id: 'body weight', label: 'Bodyweight' },
  { id: 'leverage machine', label: 'Machine' },
  { id: 'band', label: 'Band' },
  { id: 'kettlebell', label: 'Kettlebell' },
];

const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' },
];

export const ExerciseLibraryView: React.FC<Props> = ({ onAddExerciseToDay }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBodyPart, setSelectedBodyPart] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [detailExercise, setDetailExercise] = useState<Exercise | null>(null);
  const [selectedDayTarget, setSelectedDayTarget] = useState<DayOfWeek>('monday');

  useEffect(() => {
    let mounted = true;
    fetchAllExercises().then((data) => {
      if (mounted) {
        setExercises(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return filterExercises(exercises, searchQuery, selectedBodyPart, selectedEquipment);
  }, [exercises, searchQuery, selectedBodyPart, selectedEquipment]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-24">
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Open Source Fitness Database
            </span>
            <span className="text-xs text-zinc-500">•</span>
            <span className="text-xs text-zinc-400">1,300+ Animated GIFs</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">Exercise Explorer &amp; Guides</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Browse movements, view execution loops, and add them to your weekly routine split.
          </p>
        </div>

        {/* Target Day quick selector */}
        <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded-xl border border-zinc-800">
          <span className="text-xs text-zinc-400 font-medium pl-1">Target Day:</span>
          <select
            value={selectedDayTarget}
            onChange={(e) => setSelectedDayTarget(e.target.value as DayOfWeek)}
            className="bg-zinc-900 border border-zinc-750 text-white font-semibold text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
          >
            {DAYS.map((d) => (
              <option key={d.key} value={d.key}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search 1,300+ exercises by name or muscle (e.g., squat, pull-up, triceps)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <select
              value={selectedEquipment}
              onChange={(e) => setSelectedEquipment(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
            >
              {EQUIPMENTS.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Body category tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {BODY_PARTS.map((bp) => (
            <button
              key={bp.id}
              onClick={() => setSelectedBodyPart(bp.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedBodyPart === bp.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              {bp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of movements */}
      {loading ? (
        <div className="py-20 text-center text-zinc-400">
          <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm font-medium">Loading exercises and animated guides...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <Dumbbell className="w-12 h-12 stroke-1 mx-auto mb-2 text-zinc-600" />
          <p className="text-white font-bold">No movements found</p>
          <p className="text-xs text-zinc-400 mt-1">Try relaxing your search filter terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.slice(0, 80).map((ex) => (
            <div
              key={ex.id}
              className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition flex flex-col justify-between shadow-md"
            >
              {/* Animated GIF demonstration */}
              <div
                className="relative h-44 bg-zinc-950 flex items-center justify-center p-2 cursor-pointer border-b border-zinc-800/80"
                onClick={() => setDetailExercise(ex)}
              >
                <ExerciseGif
                  gifUrl={ex.gifUrl}
                  exerciseId={ex.id}
                  name={ex.name}
                  className="max-h-full max-w-full"
                  imgClassName="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-0.5 rounded text-[10px] font-medium text-zinc-300 border border-zinc-700 flex items-center gap-1 pointer-events-none">
                  <Info className="w-3 h-3 text-emerald-400" />
                  Guide
                </div>
              </div>

              {/* Info */}
              <div className="p-3.5 space-y-3 flex flex-col justify-between flex-1">
                <div>
                  <h4
                    onClick={() => setDetailExercise(ex)}
                    className="font-bold text-white capitalize text-sm hover:text-emerald-400 transition cursor-pointer line-clamp-1"
                    title={ex.name}
                  >
                    {ex.name}
                  </h4>

                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold capitalize border border-emerald-500/20">
                      {ex.target || ex.bodyPart}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] capitalize">
                      {ex.equipment}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-zinc-800">
                  <button
                    onClick={() => setDetailExercise(ex)}
                    className="flex-1 py-1.5 text-xs text-zinc-400 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 rounded-lg transition font-medium text-center"
                  >
                    Form Guide
                  </button>
                  <button
                    onClick={() => onAddExerciseToDay(ex, selectedDayTarget)}
                    className="flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-lg transition shadow-sm"
                    title={`Add to ${selectedDayTarget}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {detailExercise && (
        <ExerciseDetailModal
          exercise={detailExercise}
          onClose={() => setDetailExercise(null)}
          onAddToRoutine={(ex) => onAddExerciseToDay(ex, selectedDayTarget)}
          dayTitle={DAYS.find((d) => d.key === selectedDayTarget)?.label}
        />
      )}
    </div>
  );
};
