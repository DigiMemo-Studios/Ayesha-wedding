
import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ASSETS, INVITATION_DATA } from '../data/invitationData';
import { FloralDivider } from './FloralOrnaments';

interface IslamicVerseProps {
  ready: boolean;
}

const FloatingButterfly: React.FC<{
  className: string;
  delay: number;
  duration: number;
  direction: number;
}> = ({ className, delay, duration, direction }) => (
  <motion.svg
    viewBox="0 0 48 40"
    aria-hidden="true"
    className={`pointer-events-none absolute h-5 w-6 ${className}`}
    initial={{ opacity: 0, x: 0, y: 12 }}
    animate={{
      opacity: [0, 0.75, 0.65, 0],
      x: [0, direction * 35, direction * 65, direction * 90],
      y: [12, -12, -30, -55],
      rotate: [0, 10 * direction, -8 * direction, 5 * direction],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      repeatDelay: 3.5,
      ease: 'easeInOut',
    }}
  >
    <g fill="#D99EAD" fillOpacity="0.72" stroke="#B77B91" strokeWidth="0.8">
      <path d="M23 19 C10 -1 1 5 7 19 C11 27 19 25 23 21Z" />
      <path d="M25 19 C38 -1 47 5 41 19 C37 27 29 25 25 21Z" />
      <path d="M23 21 C13 25 13 35 21 32 L24 23Z" />
      <path d="M25 21 C35 25 35 35 27 32 L24 23Z" />
    </g>
    <path d="M24 16 L24 30 M24 17 Q18 8 15 10 M24 17 Q30 8 33 10"
      fill="none" stroke="#9B7180" strokeWidth="1.1" strokeLinecap="round" />
  </motion.svg>
);

export const IslamicVerse: React.FC<IslamicVerseProps> = ({ ready }) => {
  const { islamicOpening } = INVITATION_DATA;
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const lanternY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 18]
  );

  return (
    <section
      id="islamic-verse"
      ref={ref}
      aria-label="Sacred Opening Verse"
      className="relative min-h-[84svh] w-full overflow-hidden flex flex-col items-center justify-start px-5 pt-0 pb-7 text-center"
    >
      {/* Hanging florals and lanterns */}
      <motion.div
        style={{ y: lanternY }}
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[440px] h-[34svh] max-h-[290px] pointer-events-none select-none"
      >
        <motion.img
          src={ASSETS.hangingLanterns}
          alt=""
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { rotate: [-0.25, 0.25, -0.25] }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: 'top center' }}
          className="w-full h-full object-contain object-top mix-blend-multiply opacity-95"
        />
      </motion.div>

      {/* Verse moved higher to use the open space */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={
          ready
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 14 }
        }
        transition={{
          duration: 1.25,
          delay: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 -mt-1 max-w-sm mx-auto"
      >
        <motion.p
          dir="rtl"
          lang="ar"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 1.2, delay: 0.35 }}
          className="font-arabic text-[1.95rem] sm:text-[2.3rem] text-[#654653] leading-[2.05]"
        >
          {islamicOpening.arabicVerse}
        </motion.p>

        <FloralDivider className="my-4" />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="font-label text-[10px] font-medium uppercase tracking-[0.28em] text-[#A77D43] mb-2.5"
        >
          {islamicOpening.reference}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 1.1, delay: 0.85 }}
          className="font-editorial italic text-xl sm:text-2xl text-[#654653] leading-relaxed"
        >
          {islamicOpening.translation}
        </motion.p>
      </motion.div>

      {/* Slow drifting butterflies */}
      {!prefersReduced && ready && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <FloatingButterfly
            className="left-[12%] top-[48%]"
            delay={0.5}
            duration={10}
            direction={1}
          />
          <FloatingButterfly
            className="right-[13%] top-[57%]"
            delay={3}
            duration={12}
            direction={-1}
          />
        </div>
      )}

      {/* Scroll cue stays close to the lower floral edge */}
      <motion.a
        href="#couple-cover"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.1, delay: 1.15 }}
        aria-label="Scroll to Ayesha and Taha couple introduction"
        className="relative z-10 mt-auto pt-5 inline-flex flex-col items-center gap-1 text-[#654653]/75 hover:text-[#654653] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A16A] px-3 py-1"
      >
        <span className="font-label text-[9px] uppercase tracking-[0.26em]">
          Scroll
        </span>
        <motion.span
          animate={
            prefersReduced ? undefined : { y: [0, 4, 0] }
          }
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ChevronDown className="h-4 w-4 text-[#A77D43]" />
        </motion.span>
      </motion.a>
    </section>
  );
};
