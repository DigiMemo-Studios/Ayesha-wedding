
import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ASSETS } from '../data/invitationData';

interface InvitationIntroProps {
  isOpen: boolean;
  onStartMusicAndOpen: () => void;
  onFinishExit: () => void;
}

const OpeningButterfly: React.FC<{
  side: 'left' | 'right';
  delay: number;
}> = ({ side, delay }) => (
  <motion.svg
    viewBox="0 0 48 40"
    aria-hidden="true"
    className={`pointer-events-none absolute top-[43%] z-40 h-7 w-8 ${side === 'left' ? 'left-[13%]' : 'right-[13%]'
      }`}
    initial={{ opacity: 0, y: 15, x: 0, rotate: 0 }}
    animate={{
      opacity: [0, 0.85, 0.7, 0],
      y: [15, -20, -55, -90],
      x: side === 'left' ? [0, 20, 45, 65] : [0, -20, -45, -65],
      rotate: side === 'left' ? [0, 12, -8, 10] : [0, -12, 8, -10],
    }}
    transition={{
      duration: 5.5,
      delay,
      ease: 'easeInOut',
    }}
  >
    <g fill="#D99EAD" fillOpacity="0.82" stroke="#B77B91" strokeWidth="0.8">
      <path d="M23 19 C10 -1 1 5 7 19 C11 27 19 25 23 21Z" />
      <path d="M25 19 C38 -1 47 5 41 19 C37 27 29 25 25 21Z" />
      <path d="M23 21 C13 25 13 35 21 32 L24 23Z" />
      <path d="M25 21 C35 25 35 35 27 32 L24 23Z" />
    </g>
    <path
      d="M24 16 L24 30 M24 17 Q18 8 15 10 M24 17 Q30 8 33 10"
      fill="none"
      stroke="#9B7180"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </motion.svg>
);

export const InvitationIntro: React.FC<InvitationIntroProps> = ({
  isOpen,
  onStartMusicAndOpen,
  onFinishExit,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReduced = useReducedMotion();

  const triggerOpen = () => {
    if (isOpening) return;

    // Start audio directly from the user's tap.
    onStartMusicAndOpen();
    setIsOpening(true);

    // Let the full slow reveal finish before showing the invitation.
    window.setTimeout(() => {
      onFinishExit();
    }, prefersReduced ? 500 : 6500);
  };

  const openingDuration = prefersReduced ? 0.2 : 2.8;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-opening-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            transition: {
              duration: prefersReduced ? 0.2 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center site-continuous-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Tap to open the wedding invitation"
        >
          <div
            className="relative h-full w-full max-w-[440px] overflow-hidden shadow-[0_24px_70px_rgba(101,70,83,0.28)]"
            style={{ perspective: '1400px' }}
          >
            {/* Solid invitation paper emerging from the envelope */}
            <motion.div
              initial={{
                y: '24%',
                scale: 0.88,
                opacity: 1,
              }}
              animate={
                isOpening
                  ? {
                    y: '-2%',
                    scale: 1,
                    opacity: 1,
                  }
                  : {
                    y: '24%',
                    scale: 0.88,
                    opacity: 1,
                  }
              }
              transition={{
                duration: prefersReduced ? 0.2 : 3.4,
                delay: isOpening && !prefersReduced ? 0.65 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-5 top-[13%] bottom-[13%] z-10 overflow-hidden border border-[#B18A58] bg-[#FFF9F1] shadow-[0_18px_55px_rgba(101,70,83,0.2)]"
            >
              <div className="absolute inset-[7px] border border-[#C5A16A]/65" />
              <div className="absolute inset-[13px] border border-[#C5A16A]/25" />

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF9F1]">
                <span className="font-editorial text-[10px] uppercase tracking-[0.38em] text-[#A77D43]">
                  Together with their families
                </span>

                <div className="my-5 h-px w-24 bg-[#C5A16A]/70" />

                <span className="font-script text-5xl sm:text-6xl text-[#654653]">
                  A &amp; T
                </span>

                <div className="mt-5 h-px w-24 bg-[#C5A16A]/70" />

                <span className="mt-5 font-label text-[9px] uppercase tracking-[0.3em] text-[#A77D43]">
                  With love and blessings
                </span>
              </div>

              <span className="absolute top-7 left-1/2 -translate-x-1/2 text-2xl text-[#B18A58]">
                ❧
              </span>
              <span className="absolute bottom-7 left-1/2 -translate-x-1/2 text-2xl text-[#B18A58]">
                ❧
              </span>
            </motion.div>

            {/* Envelope flap opens upwards */}
            <motion.div
              initial={false}
              animate={
                isOpening
                  ? {
                    rotateX: prefersReduced ? 0 : -165,
                    opacity: prefersReduced ? 0 : 1,
                  }
                  : {
                    rotateX: 0,
                    opacity: 1,
                  }
              }
              transition={{
                duration: openingDuration,
                delay: isOpening && !prefersReduced ? 0.35 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                clipPath: 'inset(0 0 50% 0)',
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 z-30"
            >
              <img
                src={ASSETS.envelope}
                alt=""
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            {/* Envelope front moves gently down and away */}
            <motion.div
              initial={false}
              animate={
                isOpening
                  ? {
                    y: prefersReduced ? 0 : '108%',
                    opacity: 0,
                    rotateX: prefersReduced ? 0 : 8,
                  }
                  : {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                  }
              }
              transition={{
                duration: prefersReduced ? 0.2 : 2.7,
                delay: isOpening && !prefersReduced ? 2.05 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'bottom center',
                clipPath: 'inset(50% 0 0 0)',
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 z-30"
            >
              <img
                src={ASSETS.envelope}
                alt=""
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            {/* Soft champagne glow around the seal */}
            <motion.div
              initial={{ opacity: 0.12, scale: 0.9 }}
              animate={
                isOpening
                  ? {
                    opacity: [0.2, 0.75, 0],
                    scale: [0.9, 1.5, 2.1],
                  }
                  : {
                    opacity: [0.12, 0.3, 0.12],
                    scale: [0.95, 1.06, 0.95],
                  }
              }
              transition={
                isOpening
                  ? {
                    duration: prefersReduced ? 0.2 : 2.2,
                    delay: 0.2,
                    ease: 'easeOut',
                  }
                  : {
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
              }
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D6B477]/70 shadow-[0_0_35px_12px_rgba(197,161,106,0.25)]"
            />

            {/* Floating golden lights */}
            {isOpening && !prefersReduced && (
              <>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((particle) => {
                  const angle = (particle * Math.PI) / 4;

                  return (
                    <motion.span
                      key={particle}
                      initial={{
                        opacity: 0,
                        scale: 0,
                        x: 0,
                        y: 0,
                      }}
                      animate={{
                        opacity: [0, 0.9, 0],
                        scale: [0, 1, 0.35],
                        x: Math.cos(angle) * 135,
                        y: Math.sin(angle) * 135,
                      }}
                      transition={{
                        duration: 2.4,
                        delay: 1.1,
                        ease: 'easeOut',
                      }}
                      className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-1.5 w-1.5 rounded-full bg-[#D6B477] shadow-[0_0_12px_3px_rgba(214,180,119,0.65)]"
                    />
                  );
                })}

                <OpeningButterfly side="left" delay={2.2} />
                <OpeningButterfly side="right" delay={2.8} />
              </>
            )}

            {/* Whole envelope remains tappable */}
            <button
              type="button"
              onClick={triggerOpen}
              disabled={isOpening}
              aria-label="Tap anywhere to open the wedding invitation"
              className="absolute inset-0 z-50 cursor-pointer bg-transparent focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#C5A16A] disabled:cursor-default"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
