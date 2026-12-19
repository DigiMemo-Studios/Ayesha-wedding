import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Mote {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  isPetal: boolean;
}

/**
 * Ambient golden shimmer motes and delicate blush petals drifting gently
 * over the continuous stationery sheet. Disabled automatically on reduced-motion.
 */
export const AmbientPetals: React.FC<{ count?: number }> = ({ count = 14 }) => {
  const prefersReduced = useReducedMotion();

  const motes = useMemo<Mote[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        leftPercent: ((i * 67 + 9) % 92) + 4,
        size: i % 3 === 0 ? 11 : i % 2 === 0 ? 8 : 5,
        duration: 12 + (i % 5) * 2.5,
        delay: (i % 7) * 1.4,
        drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 7),
        isPetal: i % 3 !== 0,
      })),
    [count]
  );

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] overflow-hidden z-20"
    >
      {motes.map((m) => (
        <motion.div
          key={m.id}
          initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '104vh'],
            x: [0, m.drift, -m.drift * 0.4, m.drift * 0.5],
            opacity: [0, 0.72, 0.6, 0],
            rotate: [0, m.drift > 0 ? 180 : -180],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: `${m.leftPercent}%` }}
          className="absolute top-0"
        >
          {m.isPetal ? (
            <svg width={m.size} height={m.size * 1.25} viewBox="0 0 14 18" fill="none">
              <path
                d="M7 1 C11 4, 13 10, 8.5 15.5 C6 17, 2.5 16, 1.5 11.5 C0.5 7, 3.5 2.5, 7 1 Z"
                fill={m.id % 2 === 0 ? '#F2D5DF' : '#FFF9F1'}
                fillOpacity="0.82"
                stroke="#C5A16A"
                strokeWidth="0.5"
              />
            </svg>
          ) : (
            <span
              className="block rounded-full bg-[#C5A16A]"
              style={{
                width: 4,
                height: 4,
                boxShadow: '0 0 7px 2px rgba(197, 161, 106, 0.45)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};
