import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS, INVITATION_DATA } from '../data/invitationData';

export const CoupleHero: React.FC = () => {
  const { couple } = INVITATION_DATA;

  return (
    <section
      id="couple-cover"
      aria-label="Ayesha and Taha — Couple Introduction"
      className="relative w-full overflow-hidden px-4 sm:px-5 py-2"
    >
      {/* Framed Standing Couple Illustration with Soft Animated Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full aspect-[2/3] overflow-hidden border border-[#C5A16A]/70 shadow-[0_14px_40px_rgba(101,70,83,0.1)]"
      >
        <motion.img
          src={ASSETS.coupleStanding}
          alt="Illustration of Muslim bride in a baby-pink embroidered saree with head veil and groom in ivory Pakistani sherwani standing beneath a pink rose arch"
          initial={{ scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />

        {/* Crisp Inner Champagne-Gold Hairline Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-[#C5A16A]/40"
        />

        {/* Staggered HTML Typography in the Open Cream Arch Space */}
        <div className="absolute inset-x-0 top-[15.5%] sm:top-[16.5%] px-8 text-center flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-editorial italic text-xs sm:text-sm text-[#654653] tracking-wide mb-1"
          >
            {couple.hostedBy}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-[2.45rem] sm:text-[2.95rem] text-[#654653] leading-[1.06] tracking-normal"
          >
            {couple.brideTitle}
            <span className="mx-2 font-editorial italic text-2xl sm:text-3xl text-[#C5A16A]">
              &amp;
            </span>
            {couple.groomTitle}
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="my-2 h-[1px] w-24 gold-hairline"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="font-label text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.2em] text-[#654653]"
          >
            {couple.eventsBanner}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};
