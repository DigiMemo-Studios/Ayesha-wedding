
import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitationData';
import { FloralDivider, StationeryFloralCorners } from './FloralOrnaments';

export const InvitationSection: React.FC = () => {
  const { formalInvitation, couple } = INVITATION_DATA;

  return (
    <section
      id="our-invitation"
      aria-label="Our Invitation"
      className="relative w-full overflow-hidden py-6 px-5 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative stationery-insert border border-[#B58B50]/85 px-8 py-14 sm:px-10 sm:py-16 text-center shadow-[0_14px_42px_rgba(87,55,68,0.13)] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#B58B50]/50"
        />

        <StationeryFloralCorners variant="top-right-bottom-left" />

        <div className="relative z-10 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-[#966D37] mb-3"
          >
            {formalInvitation.heading}
          </motion.h2>

          <motion.p
            dir="rtl"
            lang="ar"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-arabic text-2xl sm:text-[1.75rem] text-[#573744] leading-[1.85] mb-3"
          >
            {formalInvitation.bismillah}
          </motion.p>

          <FloralDivider className="mb-5" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.15 }}
          >
            <p className="font-editorial italic text-lg text-[#573744] mb-1.5">
              {formalInvitation.openingLine}
            </p>

            <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#573744] tracking-wide mb-2">
              {formalInvitation.hostsLine}
            </p>

            <p className="font-editorial text-base sm:text-lg text-[#573744] max-w-[260px] mx-auto leading-relaxed mb-6">
              {formalInvitation.inviteLine}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mb-3"
          >
            <p className="font-script text-5xl text-[#573744] leading-none">
              {couple.brideTitle}
            </p>
            <p className="font-label text-[10px] font-medium tracking-[0.12em] text-[#92566D] mt-2">
              {couple.brideParentLine}
            </p>
          </motion.div>

          <div className="my-2.5 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#B58B50]/80" />
            <span className="font-label text-[10px] font-semibold uppercase tracking-[0.28em] text-[#966D37]">
              {formalInvitation.connectorWord}
            </span>
            <span className="h-[1px] w-7 bg-[#B58B50]/80" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-2 mb-7"
          >
            <p className="font-script text-5xl text-[#573744] leading-none">
              {couple.groomTitle}
            </p>
            <p className="font-label text-[10px] font-medium tracking-[0.12em] text-[#92566D] mt-2">
              {couple.groomParentLine}
            </p>
          </motion.div>

          <div className="h-[1px] w-28 gold-hairline mb-4" aria-hidden="true" />

          <p className="font-editorial italic text-lg text-[#573744] max-w-[240px]">
            {formalInvitation.closingLine}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
