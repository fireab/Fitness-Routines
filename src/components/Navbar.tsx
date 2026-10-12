import React from 'react';
import { UserPreferences } from '../types';
import { playCountdownPip } from '../utils/audio';
import {
  Flame,
  Volume2,
  VolumeX,
  Settings,
  Dumbbell,
  Play,
  History,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface Props {
  currentMode: 'user' | 'admin' | 'workout';
  onSwitchMode: (mode: 'user' | 'admin') => void;
  userTab: 'workout' | 'history';
  onSelectUserTab: (tab: 'workout' | 'history') => void;
  isWorkoutInProgress: boolean;
  onResumeWorkout: () => void;
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
}

export const Navbar: React.FC<Props> = ({
  currentMode,
  onSwitchMode,
  userTab,
  onSelectUserTab,
  isWorkoutInProgress,
  onResumeWorkout,
  preferences,
  onUpdatePreferences,
}) => {
  const toggleSound = () => {
    const nextVal = !preferences.soundEnabled;
    onUpdatePreferences({ ...preferences, soundEnabled: nextVal });
    if (nextVal) {
      playCountdownPip();
    }
  };

  const toggleUnits = () => {
    const nextUnit = preferences.weightUnit === 'kg' ? 'lbs' : 'kg';
    onUpdatePreferences({ ...preferences, weightUnit: nextUnit });
  };

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90 shadow-md">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2.5 overflow-hidden">
        {/* Brand logo - Fixed at left, shrink-0 */}
        <div
          onClick={() => onSwitchMode('user')}
          className="flex items-center gap-2 cursor-pointer shrink-0 select-none group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-zinc-950 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Flame className="w-4 h-4 fill-current" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm sm:text-base font-black text-white tracking-tight">
              FlexFlow
            </span>
            <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 shrink-0">
              {currentMode === 'admin' ? 'SETUP' : 'APP'}
            </span>
          </div>
        </div>

        {/* Side-Scrollable Navigation & Actions Track */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-nowrap py-1 px-1 -mr-1 shrink min-w-0">
          {currentMode === 'user' ? (
            <>
              {/* Workout Tab Chip */}
              <button
                onClick={() => onSelectUserTab('workout')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 whitespace-nowrap transition active:scale-95 ${
                  userTab === 'workout'
                    ? 'bg-zinc-800 text-white border border-zinc-700 shadow-sm'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                <Dumbbell className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Workout</span>
              </button>

              {/* Logs Tab Chip */}
              <button
                onClick={() => onSelectUserTab('history')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 whitespace-nowrap transition active:scale-95 ${
                  userTab === 'history'
                    ? 'bg-zinc-800 text-white border border-zinc-700 shadow-sm'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                <History className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Logs</span>
              </button>

              {/* Active workout indicator if running */}
              {isWorkoutInProgress && (
                <button
                  onClick={onResumeWorkout}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse shrink-0 whitespace-nowrap active:scale-95"
                >
                  <Play className="w-3 h-3 fill-current shrink-0" />
                  <span>In Session</span>
                </button>
              )}
            </>
          ) : (
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/20 shrink-0 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Routine Setup</span>
            </div>
          )}

          {/* Divider dot */}
          <span className="w-1 h-1 rounded-full bg-zinc-700 shrink-0 mx-0.5"></span>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-1.5 rounded-xl text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 shrink-0 transition active:scale-95"
            title={preferences.soundEnabled ? 'Mute sound' : 'Enable sound'}
            aria-label="Toggle audio"
          >
            {preferences.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-zinc-500" />
            )}
          </button>

          {/* Weight Unit Toggle (kg/lbs) */}
          <button
            onClick={toggleUnits}
            className="px-2 py-1.5 rounded-xl text-[11px] font-black bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white border border-zinc-800 shrink-0 uppercase transition active:scale-95"
            title="Toggle kg/lbs"
            aria-label="Toggle weight unit"
          >
            {preferences.weightUnit}
          </button>

          {/* Mode Switcher Button */}
          {currentMode === 'admin' ? (
            <button
              onClick={() => onSwitchMode('user')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs shrink-0 whitespace-nowrap transition shadow-sm active:scale-95"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Exit Setup</span>
            </button>
          ) : (
            <button
              onClick={() => onSwitchMode('admin')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 text-white font-bold text-xs shrink-0 whitespace-nowrap transition active:scale-95 shadow-sm"
              title="Open routine setup to customize movements, sets & reps"
            >
              <Settings className="w-3.5 h-3.5 text-emerald-400" />
              <span>Setup</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
