import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { INVITATION_SECTIONS } from '../data/invitationData';

export const SectionNavigation: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(INVITATION_SECTIONS[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    INVITATION_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(sec.id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -42% 0px',
          threshold: 0.05,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const currentIndex = INVITATION_SECTIONS.findIndex((s) => s.id === activeId);
  const currentSection =
    INVITATION_SECTIONS[currentIndex >= 0 ? currentIndex : 0];
  const nextSection =
    INVITATION_SECTIONS[(currentIndex + 1) % INVITATION_SECTIONS.length];

  const jumpTo = (id: string) => {
    setDrawerOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative flex items-center gap-2 pointer-events-auto">
      {/* Subtle Bottom-Center Section Pill (Video-11355 signature UI) */}
      <button
        type="button"
        onClick={() => jumpTo(nextSection.id)}
        aria-label={`Current section: ${currentSection.label}. Tap to continue to ${nextSection.label}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A16A]/75 bg-[#FFF9F2]/94 px-4 py-2 text-[#80566A] shadow-[0_6px_20px_rgba(128,86,106,0.16)] backdrop-blur-sm transition hover:bg-[#F3D9E2]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A16A]"
      >
        <span className="font-editorial italic text-sm">
          {currentSection.shortLabel}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#C5A16A]" aria-hidden="true" />
      </button>

      {/* Subtle Circular Chapter Menu Toggle */}
      <button
        type="button"
        onClick={() => setDrawerOpen((prev) => !prev)}
        aria-expanded={drawerOpen}
        aria-label="Open invitation sections menu"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A16A]/80 bg-[#FFF9F2]/94 text-[#80566A] shadow-[0_6px_20px_rgba(128,86,106,0.18)] backdrop-blur-sm transition hover:bg-[#F3D9E2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A16A]"
      >
        {drawerOpen ? (
          <X className="h-4 w-4 text-[#C5A16A]" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4 text-[#80566A]" aria-hidden="true" />
        )}
      </button>

      {/* Minimal Chapter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-12 right-0 w-56 border border-[#C5A16A]/80 bg-[#FFF9F2]/98 p-2.5 shadow-[0_18px_45px_rgba(128,86,106,0.22)] backdrop-blur-md"
          >
            <p className="px-2.5 pt-1 pb-2 font-label text-[9px] uppercase tracking-[0.22em] text-[#C5A16A] border-b border-[#C5A16A]/30">
              Invitation Sections
            </p>
            <ul className="mt-1 space-y-0.5">
              {INVITATION_SECTIONS.map((sec, idx) => {
                const isActive = sec.id === activeId;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(sec.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 text-left transition ${
                        isActive
                          ? 'bg-[#F3D9E2]/70 font-semibold text-[#80566A]'
                          : 'text-[#80566A]/80 hover:bg-[#F3D9E2]/35'
                      }`}
                    >
                      <span className="font-editorial text-base">
                        {sec.label}
                      </span>
                      <span className="font-label text-[9px] text-[#C5A16A]">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
