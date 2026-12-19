import React from 'react';
import { motion } from 'framer-motion';
import { Music, Pause } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
      aria-pressed={isPlaying}
      className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-2 shadow-[0_6px_20px_rgba(101,70,83,0.18)] backdrop-blur-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A16A] ${
        isPlaying
          ? 'border-[#C5A16A] bg-[#FFF9F1]/95 text-[#654653]'
          : 'border-[#C5A16A]/75 bg-[#F6E5EA]/95 text-[#654653]/85 hover:bg-[#FFF9F1]'
      }`}
    >
      {isPlaying ? (
        <>
          <Pause className="h-3.5 w-3.5 text-[#C5A16A]" aria-hidden="true" />
          <span
            className="flex items-end gap-0.5 h-3"
            aria-hidden="true"
          >
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={{ height: ['35%', '100%', '40%'] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: bar * 0.18,
                  ease: 'easeInOut',
                }}
                className="w-[2px] rounded-full bg-[#C5A16A]"
              />
            ))}
          </span>
          <span className="font-label text-[9px] font-medium uppercase tracking-[0.16em]">
            Playing
          </span>
        </>
      ) : (
        <>
          <Music className="h-3.5 w-3.5 text-[#B77B91]" aria-hidden="true" />
          <span className="font-label text-[9px] font-medium uppercase tracking-[0.16em]">
            Paused
          </span>
        </>
      )}
    </button>
  );
};
