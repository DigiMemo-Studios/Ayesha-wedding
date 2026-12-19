
import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/invitationData';

export const FloralDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, scaleX: 0.75 }}
    whileInView={{ opacity: 1, scaleX: 1 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    className={`flex items-center justify-center gap-3 select-none ${className}`}
    aria-hidden="true"
  >
    <span className="h-[1px] w-14 sm:w-20 bg-[#B58B50]/80" />

    <motion.svg
      width="26"
      height="18"
      viewBox="0 0 26 18"
      fill="none"
      animate={{ rotate: [0, 3, 0, -3, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M13 1.5 L17 9 L13 16.5 L9 9 Z"
        stroke="#B58B50"
        strokeWidth="0.95"
        fill="#FFF9F1"
      />
      <path
        d="M3 9 C6 6, 8 7, 9 9 C8 11, 6 12, 3 9 Z"
        stroke="#B58B50"
        strokeWidth="0.8"
        fill="#F2D5DF"
        fillOpacity="0.8"
      />
      <path
        d="M23 9 C20 6, 18 7, 17 9 C18 11, 20 12, 23 9 Z"
        stroke="#B58B50"
        strokeWidth="0.8"
        fill="#F2D5DF"
        fillOpacity="0.8"
      />
      <circle cx="13" cy="9" r="1.4" fill="#B58B50" />
    </motion.svg>

    <span className="h-[1px] w-14 sm:w-20 bg-[#B58B50]/80" />
  </motion.div>
);

export const SectionBridge: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, scaleX: 0.7 }}
    whileInView={{ opacity: 1, scaleX: 1 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    aria-hidden="true"
    className={`relative flex items-center justify-center py-3 px-8 select-none ${className}`}
  >
    <span className="h-[1px] flex-1 bg-[#B58B50]/65" />

    <svg
      width="38"
      height="20"
      viewBox="0 0 44 22"
      fill="none"
      className="mx-3 shrink-0"
    >
      <path
        d="M4 11 C10 6, 16 7, 18 11 C16 15, 10 16, 4 11 Z"
        fill="#F2D5DF"
        fillOpacity="0.8"
        stroke="#B58B50"
        strokeWidth="0.8"
      />
      <path
        d="M40 11 C34 6, 28 7, 26 11 C28 15, 34 16, 40 11 Z"
        fill="#F2D5DF"
        fillOpacity="0.8"
        stroke="#B58B50"
        strokeWidth="0.8"
      />
      <path
        d="M22 2 L26.5 11 L22 20 L17.5 11 Z"
        fill="#FFF9F1"
        stroke="#B58B50"
        strokeWidth="1"
      />
      <circle cx="22" cy="11" r="1.6" fill="#B58B50" />
    </svg>

    <span className="h-[1px] flex-1 bg-[#B58B50]/65" />
  </motion.div>
);

export const StationeryFloralCorners: React.FC<{
  variant?: 'top-right-bottom-left' | 'all-four' | 'bottom-two';
}> = ({ variant = 'top-right-bottom-left' }) => (
  <>
    {(variant === 'top-right-bottom-left' || variant === 'all-four') && (
      <motion.img
        src={ASSETS.floral}
        alt=""
        aria-hidden="true"
        animate={{ rotate: [12, 14, 12] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none select-none absolute -top-5 -right-5 w-16 sm:w-20 opacity-60 mix-blend-multiply"
      />
    )}

    {variant === 'all-four' && (
      <motion.img
        src={ASSETS.floral}
        alt=""
        aria-hidden="true"
        animate={{ rotate: [-12, -14, -12] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none select-none absolute -top-5 -left-5 w-16 sm:w-20 opacity-55 mix-blend-multiply -scale-x-100"
      />
    )}

    <motion.img
      src={ASSETS.floral}
      alt=""
      aria-hidden="true"
      animate={{ rotate: [-165, -163, -165] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className="pointer-events-none select-none absolute -bottom-5 -left-5 w-16 sm:w-20 opacity-60 mix-blend-multiply"
    />

    {(variant === 'all-four' || variant === 'bottom-two') && (
      <motion.img
        src={ASSETS.floral}
        alt=""
        aria-hidden="true"
        animate={{ rotate: [165, 163, 165] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none select-none absolute -bottom-5 -right-5 w-16 sm:w-20 opacity-55 mix-blend-multiply -scale-x-100"
      />
    )}
  </>
);
