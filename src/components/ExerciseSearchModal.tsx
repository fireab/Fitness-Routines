import React, { useState, useEffect, useMemo } from 'react';
import { Exercise, RoutineExercise } from '../types';
import { fetchAllExercises, filterExercises, saveCustomExercise } from '../utils/exerciseService';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { ExerciseGif } from './ExerciseGif';
import {
  Search,
  X,
  Plus,
  Dumbbell,
  Filter,
  Check,
  Sparkles,
  Info,
  Clock,
  Repeat,
  Layers,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAddExercise: (exerciseData: Omit<RoutineExercise, 'id'>) => void;
  dayTitle: string;
}

const BODY_PARTS = [
  { id: 'all', label: 'All Muscles' },
  { id: 'chest', label: 'Chest' },
  { id: 'back', label: 'Back' },
  { id: 'shoulders', label: 'Shoulders' },
  { id: 'upper arms', label: 'Arms (Bi/Tri)' },
  { id: 'upper legs', label: 'Legs & Glutes' },
  { id: 'waist', label: 'Core & Abs' },
  { id: 'cardio', label: 'Cardio' },
];

const EQUIPMENTS = [
  { id: 'all', label: 'All Equipment' },
  { id: 'barbell', label: 'Barbell' },
  { id: 'dumbbell', label: 'Dumbbell' },
  { id: 'cable', label: 'Cable Machine' },
  { id: 'body weight', label: 'Bodyweight' },
  { id: 'leverage machine', label: 'Machine' },
  { id: 'band', label: 'Resistance Band' },
  { id: 'kettlebell', label: 'Kettlebell' },
];

export const ExerciseSearchModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onAddExercise,
  dayTitle,
}) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBodyPart, setSelectedBodyPart] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [detailExercise, setDetailExercise] = useState<Exercise | null>(null);

  // Configuration for newly added exercise
  const [configuringExercise, setConfiguringExercise] = useState<Exercise | null>(null);
  const [customSets, setCustomSets] = useState(3);
  const [customReps, setCustomReps] = useState('10-12');
  const [customRest, setCustomRest] = useState(60);
  const [customWeight, setCustomWeight] = useState('');
  const [customNotes, setCustomNotes] = useState('');

  // Custom exercise tab
  const [activeTab, setActiveTab] = useState<'search' | 'create'>('search');
  const [customName, setCustomName] = useState('');
  const [customMuscle, setCustomMuscle] = useState('Chest');
  const [customBodyPart, setCustomBodyPart] = useState('chest');
  const [customEquip, setCustomEquip] = useState('Dumbbell');
  const [customGifUrl, setCustomGifUrl] = useState('');
  const [customInstructions, setCustomInstructions] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    setLoading(true);
    fetchAllExercises().then((data) => {
      if (mounted) {
        setExercises(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [isOpen]);

  const filtered = useMemo(() => {
    return filterExercises(exercises, searchQuery, selectedBodyPart, selectedEquipment);
  }, [exercises, searchQuery, selectedBodyPart, selectedEquipment]);

  if (!isOpen) return null;

  const handleStartConfigure = (ex: Exercise) => {
    setConfiguringExercise(ex);
    // default presets based on movement type
    if (ex.equipment.includes('barbell')) {
      setCustomSets(4);
      setCustomReps('6-8');
      setCustomRest(90);
    } else if (ex.bodyPart.includes('waist') || ex.bodyPart.includes('cardio')) {
      setCustomSets(3);
      setCustomReps('15-20');
      setCustomRest(45);
    } else {
      setCustomSets(3);
      setCustomReps('10-12');
      setCustomRest(60);
    }
  };

  const handleConfirmAdd = () => {
    if (!configuringExercise) return;
    onAddExercise({
      exerciseId: configuringExercise.id,
      name: configuringExercise.name,
      gifUrl: configuringExercise.gifUrl,
      target: configuringExercise.target,
      bodyPart: configuringExercise.bodyPart,
      equipment: configuringExercise.equipment,
      sets: customSets,
      reps: customReps,
      restSeconds: customRest,
      targetWeight: customWeight.trim() || undefined,
      notes: customNotes.trim() || undefined,
    });
    setConfiguringExercise(null);
    onClose();
  };

  const handleCreateCustomMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newEx: Exercise = {
      id: `custom-${Date.now()}`,
      name: customName.trim(),
      target: customMuscle.trim().toLowerCase(),
      bodyPart: customBodyPart,
      equipment: customEquip.trim().toLowerCase(),
      gifUrl: customGifUrl.trim(),
      instructions: customInstructions.trim(),
    };

    saveCustomExercise(newEx);
    setExercises((prev) => [newEx, ...prev]);

    // Add directly to routine
    onAddExercise({
      exerciseId: newEx.id,
      name: newEx.name,
      gifUrl: newEx.gifUrl,
      target: newEx.target,
      bodyPart: newEx.bodyPart,
      equipment: newEx.equipment,
      sets: customSets,
      reps: customReps,
      restSeconds: customRest,
      targetWeight: customWeight.trim() || undefined,
      notes: customNotes.trim() || undefined,
    });

    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
        <div
          className="relative w-full max-w-5xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400">
                  Open Source Exercise Library
                </span>
                <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full border border-zinc-700">
                  {exercises.length > 0 ? `${exercises.length}+ movements` : 'Loading...'}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white">
                Add Movement to <span className="text-emerald-400">{dayTitle}</span>
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center px-6 border-b border-zinc-800 bg-zinc-950/40">
            <button
              onClick={() => setActiveTab('search')}
              className={`py-3 px-4 text-sm font-semibold border-b-2 transition flex items-center gap-2 ${
                activeTab === 'search'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Search className="w-4 h-4" />
              Search &amp; Filter Library
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`py-3 px-4 text-sm font-semibold border-b-2 transition flex items-center gap-2 ${
                activeTab === 'create'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Create Custom Movement
            </button>
          </div>

          {activeTab === 'search' ? (
            <div className="flex flex-col flex-1 overflow-hidden">
              {/* Search & Filter Bar */}
              <div className="p-4 sm:p-6 border-b border-zinc-800 bg-zinc-900/60 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="Search by movement name, muscle (e.g. bench press, lats, biceps, quads)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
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

                {/* Body part pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {BODY_PARTS.map((bp) => (
                    <button
                      key={bp.id}
                      onClick={() => setSelectedBodyPart(bp.id)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        selectedBodyPart === bp.id
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-transparent'
                      }`}
                    >
                      {bp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Exercise Grid */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-64 text-zinc-400">
                    <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mb-3"></div>
                    <p className="text-sm">Loading animated exercise library...</p>
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-zinc-500 text-center">
                    <Dumbbell className="w-12 h-12 stroke-1 mb-3 text-zinc-600" />
                    <p className="text-base font-semibold text-zinc-300">No exercises found</p>
                    <p className="text-xs text-zinc-500 max-w-sm mt-1">
                      Try searching with different terms or switch to the &quot;Create Custom Movement&quot; tab to add your own.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.slice(0, 75).map((ex) => (
                      <div
                        key={ex.id}
                        className="group bg-zinc-950/70 border border-zinc-800/90 rounded-xl overflow-hidden hover:border-zinc-700 transition flex flex-col hover:shadow-lg"
                      >
                        {/* Animated GIF demonstration preview */}
                        <div
                          className="relative h-44 bg-zinc-950 flex items-center justify-center p-2 cursor-pointer border-b border-zinc-800/60"
                          onClick={() => setDetailExercise(ex)}
                        >
                          <ExerciseGif
                            gifUrl={ex.gifUrl}
                            exerciseId={ex.id}
                            name={ex.name}
                            className="max-h-full max-w-full"
                            imgClassName="max-h-full max-w-full object-contain transition-transform group-hover:scale-105 duration-300"
                          />
                          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-0.5 rounded text-[10px] font-medium text-zinc-300 border border-zinc-700 flex items-center gap-1 pointer-events-none">
                            <Info className="w-3 h-3 text-emerald-400" />
                            Guide
                          </div>
                        </div>

                        {/* Info & action */}
                        <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
                          <div>
                            <h4
                              onClick={() => setDetailExercise(ex)}
                              className="font-semibold text-white capitalize text-sm hover:text-emerald-400 transition cursor-pointer line-clamp-1"
                              title={ex.name}
                            >
                              {ex.name}
                            </h4>

                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[11px] font-medium border border-emerald-500/20 capitalize">
                                {ex.target || ex.bodyPart}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[11px] font-medium capitalize">
                                {ex.equipment}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/60">
                            <button
                              type="button"
                              onClick={() => setDetailExercise(ex)}
                              className="flex-1 py-1.5 text-xs text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition font-medium text-center"
                            >
                              View Guide
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStartConfigure(ex)}
                              className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-lg transition shadow-sm"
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
                {filtered.length > 75 && (
                  <p className="text-center text-xs text-zinc-500 py-4">
                    Showing top 75 of {filtered.length} matches. Type more letters to refine your search.
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* Custom Exercise Tab */
            <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
              <form onSubmit={handleCreateCustomMovement} className="space-y-4">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-300 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-200">Custom Movement Creator</p>
                    <p className="text-zinc-400 mt-0.5">
                      Have a specific variation, calisthenics skill, or gym machine exercise? Add it with custom sets, reps, and optional GIF animation URL.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                    Movement Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bulgarian Split Squat, Deficit Deadlift..."
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                      Primary Target Muscle
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Quads, Upper Chest, Hamstrings"
                      value={customMuscle}
                      onChange={(e) => setCustomMuscle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                      Body Category
                    </label>
                    <select
                      value={customBodyPart}
                      onChange={(e) => setCustomBodyPart(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                    >
                      {BODY_PARTS.filter((b) => b.id !== 'all').map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                      Equipment
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Dumbbell, Barbell, Bodyweight, Cable"
                      value={customEquip}
                      onChange={(e) => setCustomEquip(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                      Custom Animated GIF / Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://example.com/animation.gif"
                      value={customGifUrl}
                      onChange={(e) => setCustomGifUrl(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-zinc-400 mb-1">
                    Coaching Cues / Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Key technique cues, tempo, or setup steps..."
                    value={customInstructions}
                    onChange={(e) => setCustomInstructions(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition shadow-lg shadow-emerald-500/20"
                  >
                    Save &amp; Add Movement to {dayTitle}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Configuration mini-sheet when clicking "+ Add" */}
      {configuringExercise && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5">
            <div className="flex items-center gap-3">
              <ExerciseGif
                gifUrl={configuringExercise.gifUrl}
                exerciseId={configuringExercise.id}
                name={configuringExercise.name}
                className="w-16 h-16 rounded-xl bg-zinc-950 p-1 border border-zinc-800 shrink-0"
                imgClassName="w-full h-full object-contain"
              />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  Configure Movement
                </span>
                <h3 className="text-base font-bold text-white capitalize leading-snug">
                  {configuringExercise.name}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <label className="block text-xs text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Target Sets
                </label>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCustomSets((s) => Math.max(1, s - 1))}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold text-white">{customSets}</span>
                  <button
                    type="button"
                    onClick={() => setCustomSets((s) => Math.min(10, s + 1))}
                    className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <label className="block text-xs text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                  <Repeat className="w-3.5 h-3.5 text-emerald-400" />
                  Target Reps
                </label>
                <input
                  type="text"
                  value={customReps}
                  onChange={(e) => setCustomReps(e.target.value)}
                  placeholder="e.g. 10-12, 8, Fail"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1 text-sm font-semibold text-white focus:outline-none focus:border-emerald-500 text-center"
                />
              </div>
            </div>

            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
              <label className="block text-xs text-zinc-400 mb-2 flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Rest Timer Between Sets ({customRest}s)
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[30, 60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setCustomRest(sec)}
                    className={`py-1.5 rounded-lg text-xs font-semibold transition ${
                      customRest === sec
                        ? 'bg-emerald-500 text-zinc-950 font-bold'
                        : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-medium">
                  Target Weight (Optional)
                </label>
                <input
                  type="text"
                  value={customWeight}
                  onChange={(e) => setCustomWeight(e.target.value)}
                  placeholder="e.g. 50 kg, 135 lbs"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-medium">
                  Form Cues / Notes
                </label>
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g. 2s pause at bottom"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfiguringExercise(null)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium text-sm transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <Check className="w-4 h-4" />
                Add to Day
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Guide detail modal */}
      {detailExercise && (
        <ExerciseDetailModal
          exercise={detailExercise}
          onClose={() => setDetailExercise(null)}
          onAddToRoutine={(ex) => {
            handleStartConfigure(ex);
          }}
          dayTitle={dayTitle}
        />
      )}
    </>
  );
};
