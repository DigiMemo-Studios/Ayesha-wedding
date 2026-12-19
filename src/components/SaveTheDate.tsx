
import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Check } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { downloadWeddingCalendarICS } from '../utils/calendar';
import { FloralDivider, StationeryFloralCorners } from './FloralOrnaments';

export const SaveTheDate: React.FC = () => {
  const { saveTheDate } = INVITATION_DATA;
  const [calendarSaved, setCalendarSaved] = useState(false);
  const prefersReduced = useReducedMotion();

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(2027, 0, 1).getDay();
    const cells: Array<number | null> = Array(firstDayOfWeek).fill(null);

    for (let d = 1; d <= 31; d += 1) {
      cells.push(d);
    }

    return cells;
  }, []);

  const handleAddToCalendar = () => {
    downloadWeddingCalendarICS();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 4500);
  };

  return (
    <section
      id="save-the-date"
      aria-label="Save the Date"
      className="relative w-full overflow-hidden py-8 px-5 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative stationery-insert border border-[#B58B50]/85 px-7 pt-12 pb-14 sm:px-9 text-center shadow-[0_14px_42px_rgba(87,55,68,0.13)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#B58B50]/50"
        />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <StationeryFloralCorners variant="bottom-two" />
        </div>

        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="absolute -top-6 left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-[#B58B50] bg-[#92566D] text-[#FFF9F1] font-script text-lg shadow-md"
        >
          A&amp;T
        </motion.div>

        <div className="relative z-10">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#573744] tracking-wide">
            <span className="italic">Save the </span>
            <span className="font-script text-[2.5rem] sm:text-[2.85rem] text-[#573744]">
              Date
            </span>
          </h2>

          <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#573744] max-w-[260px] mx-auto leading-relaxed">
            {saveTheDate.subtitle}
          </p>

          <FloralDivider className="my-5" />

          <div className="flex items-center justify-center gap-3 text-[#573744] mb-5">
            <span className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#966D37]">
              {saveTheDate.dayName}
            </span>
            <span className="h-3 w-[1px] bg-[#B58B50]/75" />
            <span className="font-editorial text-2xl font-semibold">
              {saveTheDate.dayNumber} {saveTheDate.monthName}
            </span>
            <span className="h-3 w-[1px] bg-[#B58B50]/75" />
            <span className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#966D37]">
              {saveTheDate.year}
            </span>
          </div>

          {/* January calendar */}
          <div
            className="mx-auto max-w-[255px] rounded-sm border border-[#B58B50]/60 bg-[#FFF9F1]/95 px-3 py-4 shadow-[0_5px_18px_rgba(87,55,68,0.08)]"
            aria-label="January 2027 calendar highlighting Sunday 3 January"
          >
            <p className="font-editorial italic text-xl font-semibold text-[#573744] mb-3">
              January 2027
            </p>

            <div className="grid grid-cols-7 gap-1 font-label text-[9px] font-semibold uppercase tracking-wider text-[#966D37] mb-2">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            {/* Calendar grid and animated heart */}
            <div className="relative">
              <div className="grid grid-cols-7 gap-1 font-editorial text-sm">
                {calendarDays.map((day, idx) => (
                  <div
                    key={idx}
                    className="relative flex h-8 items-center justify-center"
                  >
                    {day !== null && (
                      <span
                        className={
                          day === 3
                            ? 'text-transparent'
                            : 'text-[#573744]'
                        }
                        aria-hidden={day === 3 ? true : undefined}
                      >
                        {day === 3 ? '03' : day}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Heart travels between dates and settles on 3 */}
              <motion.div
                initial={{
                  left: 'calc((100% / 7) * 5 + (100% / 14) - 16px)',
                  top: 0,
                  scale: 0.85,
                }}
                whileInView={
                  prefersReduced
                    ? {
                      left: 'calc((100% / 14) - 16px)',
                      top: 36,
                      scale: 1,
                    }
                    : {
                      left: [
                        'calc((100% / 7) * 5 + (100% / 14) - 16px)',
                        'calc((100% / 14) - 16px)',
                        'calc((100% / 7) * 1 + (100% / 14) - 16px)',
                        'calc((100% / 7) * 2 + (100% / 14) - 16px)',
                        'calc((100% / 14) - 16px)',
                      ],
                      top: [0, 36, 36, 72, 36],
                      scale: [0.85, 1.12, 0.95, 1.1, 1],
                    }
                }
                viewport={{ once: true, amount: 0.7 }}
                transition={
                  prefersReduced
                    ? { duration: 0.3 }
                    : {
                      duration: 5.8,
                      times: [0, 0.22, 0.43, 0.65, 0.88],
                      ease: [
                        'easeInOut',
                        'easeInOut',
                        'easeInOut',
                        'easeInOut',
                      ],
                      scale: {
                        duration: 5.8,
                        times: [0, 0.22, 0.43, 0.65, 0.88],
                        ease: 'easeInOut',
                      },
                    }
                }
                className="absolute z-10 flex h-8 w-8 items-center justify-center"
                style={{ pointerEvents: 'none' }}
              >
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                        scale: [1, 1.08, 1],
                      }
                  }
                  transition={{
                    duration: 2.2,
                    delay: 5.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M18 31 C11 26, 4 20.5, 4 13.5 C4 9, 7.5 6, 11.5 6 C14.5 6, 16.8 7.6, 18 9.8 C19.2 7.6, 21.5 6, 24.5 6 C28.5 6, 32 9, 32 13.5 C32 20.5, 25 26, 18 31 Z"
                      stroke="#A96880"
                      strokeWidth="1.2"
                      fill="#F2D5DF"
                      fillOpacity="0.98"
                    />
                  </svg>

                  <span className="relative z-10 text-xs font-label font-semibold text-[#573744]">
                    03
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>

          <p className="mt-5 font-editorial text-lg font-semibold text-[#573744]">
            {saveTheDate.venueShort}
          </p>

          <div className="mt-4 flex flex-col items-center gap-2 pb-2">
            <motion.button
              type="button"
              onClick={handleAddToCalendar}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 border border-[#B58B50] bg-[#FFF9F1] px-5 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-[#573744] transition hover:bg-[#F2D5DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B50]"
            >
              {calendarSaved ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#966D37]" />
                  <span>Calendar File Downloaded</span>
                </>
              ) : (
                <>
                  <CalendarPlus className="h-3.5 w-3.5 text-[#966D37]" />
                  <span>Add to Calendar</span>
                </>
              )}
            </motion.button>

            <span className="font-label text-[9px] font-medium tracking-[0.1em] text-[#573744] max-w-[205px] leading-relaxed">
              3 January 2027 • 3:30 PM
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
