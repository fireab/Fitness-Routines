import React, { useState } from 'react';
import { Dumbbell, RefreshCw } from 'lucide-react';

interface Props {
  gifUrl?: string;
  name?: string;
  exerciseId?: string;
  className?: string;
  imgClassName?: string;
}

// Map of common exercise IDs/names to pre-cached local GIFs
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

export const ExerciseGif: React.FC<Props> = ({
  gifUrl,
  name = 'Exercise',
  exerciseId,
  className = '',
  imgClassName = '',
}) => {
  const [loadError, setLoadError] = useState(false);
  const [attemptedLocal, setAttemptedLocal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Determine starting source URL
  let initialSrc = gifUrl;
  if (!initialSrc && exerciseId && LOCAL_GIF_MAP[exerciseId]) {
    initialSrc = LOCAL_GIF_MAP[exerciseId];
  }

  const [currentSrc, setCurrentSrc] = useState<string | undefined>(initialSrc);

  const handleError = () => {
    // If external URL failed, try local fallback if available
    if (!attemptedLocal && exerciseId && LOCAL_GIF_MAP[exerciseId]) {
      setAttemptedLocal(true);
      setCurrentSrc(LOCAL_GIF_MAP[exerciseId]);
      setIsLoading(true);
      return;
    }

    // Try name-based local match if not already tried
    if (!attemptedLocal && name) {
      const lower = name.toLowerCase();
      for (const [id, localPath] of Object.entries(LOCAL_GIF_MAP)) {
        if (
          (lower.includes('bench') && id === '0025') ||
          (lower.includes('squat') && id === '0043') ||
          (lower.includes('deadlift') && id === '0032') ||
          (lower.includes('pull-up') && id === '0652') ||
          (lower.includes('push-up') && id === '0662') ||
          (lower.includes('curl') && id === '0285') ||
          (lower.includes('plank') && id === '0464')
        ) {
          setAttemptedLocal(true);
          setCurrentSrc(localPath);
          setIsLoading(true);
          return;
        }
      }
    }

    setLoadError(true);
    setIsLoading(false);
  };

  if (loadError || !currentSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 bg-zinc-950/80 rounded-xl border border-zinc-800 text-zinc-500 text-center select-none ${className}`}
      >
        <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 mb-1.5 shadow-inner">
          <Dumbbell className="w-5 h-5 animate-pulse" />
        </div>
        <span className="text-[11px] font-semibold text-zinc-300 capitalize truncate max-w-[130px]">
          {name}
        </span>
        <span className="text-[9px] text-zinc-500 uppercase tracking-wider">Form Guide</span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/60 z-10 backdrop-blur-[2px]">
          <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
        </div>
      )}
      <img
        src={currentSrc}
        alt={name}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        onLoad={() => setIsLoading(false)}
        onError={handleError}
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        } ${imgClassName}`}
        loading="lazy"
      />
    </div>
  );
};
