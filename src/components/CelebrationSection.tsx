
import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS, INVITATION_DATA } from '../data/invitationData';
import { FloralDivider, StationeryFloralCorners } from './FloralOrnaments';

export const CelebrationSection: React.FC = () => {
  const { celebrationProgramme } = INVITATION_DATA;

  return (
    <section
      id="the-celebration"
      aria-label="The Celebration — Wedding Programme"
      className="relative w-full overflow-hidden px-4 sm:px-6 py-12 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative stationery-insert w-full max-w-3xl mx-auto box-border border border-[#B58B50]/85 px-4 py-10 sm:px-12 sm:py-16 text-center shadow-[0_15px_50px_rgba(87,55,68,0.14)] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-[#B58B50]/50"
        />

        <StationeryFloralCorners variant="top-right-bottom-left" />

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(242,213,223,0.25),transparent_70%)]"
        />

        <motion.img
          src={ASSETS.urnFlowers}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 0.48, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none select-none absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 w-[65px] sm:w-[125px] h-auto mix-blend-multiply"
        />

        <motion.img
          src={ASSETS.urnFlowers}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 0.48, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none select-none absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 w-[65px] sm:w-[125px] h-auto mix-blend-multiply -scale-x-100"
        />

        <div className="relative z-10 max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-label text-[10px] sm:text-xs font-semibold uppercase tracking-[0.32em] text-[#966D37] mb-3">
              A Day Filled With Love & Blessings
            </p>

            <h2 className="font-editorial text-3xl sm:text-5xl uppercase tracking-[0.13em] text-[#573744]">
              {celebrationProgramme.heading}
            </h2>

            <FloralDivider className="my-5 sm:my-7" />

            <p className="font-editorial italic text-base sm:text-lg text-[#754D60] mb-9">
              Join us for these beautiful moments
            </p>
          </motion.div>

          <div className="space-y-4 sm:space-y-5">
            {celebrationProgramme.programme.map((item, idx) => (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <div className="relative border border-[#B58B50]/75 bg-[#FFF9F1]/95 px-4 py-6 sm:px-8 sm:py-7 shadow-[0_6px_22px_rgba(87,55,68,0.09)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1.5 border border-[#B58B50]/30 pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="flex items-center justify-center gap-3 mb-1">
                      <span className="w-8 sm:w-12 h-px bg-[#B58B50]/75" />
                      <span className="font-label text-[9px] font-semibold tracking-[0.28em] text-[#966D37] uppercase">
                        Event 0{idx + 1}
                      </span>
                      <span className="w-8 sm:w-12 h-px bg-[#B58B50]/75" />
                    </div>

                    <p className="font-label text-sm sm:text-base font-semibold tracking-[0.24em] text-[#966D37]">
                      {item.time}
                    </p>

                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#573744] leading-snug max-w-md mx-auto">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <p className="font-editorial italic text-base sm:text-lg text-[#92566D]">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-9 sm:mt-11"
          >
            <FloralDivider className="mb-5" />

            <p className="font-editorial italic text-base sm:text-lg text-[#573744] leading-relaxed max-w-md mx-auto">
              {celebrationProgramme.closingNote}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
