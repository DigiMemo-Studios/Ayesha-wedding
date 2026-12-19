
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { ASSETS, INVITATION_DATA } from '../data/invitationData';
import { FloralDivider, StationeryFloralCorners } from './FloralOrnaments';

export const VenueSection: React.FC = () => {
  const { venue, guestInfo } = INVITATION_DATA;
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="venue-rsvp"
      aria-label="Venue, Guest Allowance and RSVP"
      className="relative w-full overflow-hidden py-6 px-5 sm:px-6 space-y-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-t-[13rem] border border-[#B58B50]/85 bg-[#FFF9F1]/88 px-8 pt-12 pb-16 text-center shadow-[0_14px_42px_rgba(87,55,68,0.14)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-[12.4rem] border border-[#B58B50]/50"
        />

        <div className="pointer-events-none select-none mx-auto max-w-[260px] -mt-6 mb-2">
          <motion.img
            src={ASSETS.hangingLanterns}
            alt=""
            aria-hidden="true"
            animate={prefersReduced ? undefined : { rotate: [0.7, -0.7, 0.7] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center' }}
            className="w-full h-auto mix-blend-multiply opacity-90"
          />
        </div>

        <StationeryFloralCorners variant="bottom-two" />

        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="font-label text-[10px] font-semibold uppercase tracking-[0.26em] text-[#966D37] mb-2"
          >
            {venue.heading}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-script text-[2.75rem] sm:text-[3.1rem] text-[#573744] leading-tight"
          >
            {venue.name}
          </motion.h2>

          <FloralDivider className="my-4" />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="font-editorial text-lg sm:text-xl font-medium text-[#573744] leading-relaxed"
          >
            {venue.addressLine1}
            <br />
            {venue.addressLine2}
            <br />
            <span className="font-semibold">{venue.cityLine}</span>
          </motion.p>

          <div className="mt-6">
            <motion.a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 border border-[#B58B50] bg-[#FFF9F1] px-7 py-2.5 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#573744] shadow-sm transition hover:bg-[#F2D5DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B50]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#966D37]" aria-hidden="true" />
              <span>{venue.buttonLabel}</span>
            </motion.a>
          </div>
        </div>
      </motion.div>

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

        <div className="relative z-10">
          <h2 className="font-label text-[11px] font-semibold uppercase tracking-[0.24em] text-[#966D37] px-2">
            {guestInfo.heading}
          </h2>

          <FloralDivider className="my-4" />

          <p className="font-editorial italic text-2xl text-[#573744]">
            {guestInfo.salutation}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-5 py-3.5 px-4 border-y border-[#B58B50]/55 bg-[#F2D5DF]/80"
          >
            <p className="font-label text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#92566D] mb-1">
              {guestInfo.allowanceLabel}
            </p>
            <p className="font-editorial text-xl font-semibold text-[#573744]">
              {guestInfo.allowanceText}
            </p>
          </motion.div>

          <p className="mt-4 font-editorial italic text-lg text-[#573744]">
            {guestInfo.welcomeNote}
          </p>

          <div className="my-6 mx-auto h-[1px] w-24 gold-hairline" aria-hidden="true" />

          <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-[#966D37] mb-5">
            {guestInfo.rsvpHeading}
          </h3>

          <div className="space-y-5 pb-2">
            {guestInfo.contacts.map((contact, idx) => (
              <motion.div
                key={contact.phoneE164}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: 0.1 + idx * 0.12 }}
              >
                <p className="font-editorial text-2xl font-semibold text-[#573744]">
                  {contact.name}
                </p>

                <div className="mt-1 flex items-center justify-center gap-3">
                  <a
                    href={`tel:${contact.phoneE164}`}
                    aria-label={`Call ${contact.name} at ${contact.phoneDisplay}`}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-medium tracking-[0.14em] text-[#573744] hover:text-[#92566D] transition underline decoration-[#B58B50]/70 underline-offset-4"
                  >
                    <Phone className="h-3 w-3 text-[#966D37]" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>

                  <span className="text-[#B58B50]/75" aria-hidden="true">•</span>

                  <a
                    href={`https://wa.me/${contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${contact.name} on WhatsApp`}
                    className="inline-flex items-center gap-1 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#92566D] hover:text-[#573744] transition"
                  >
                    <MessageCircle className="h-3 w-3 text-[#966D37]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
