
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Copy, Check, ArrowUp } from 'lucide-react';
import { ASSETS, INVITATION_DATA } from '../data/invitationData';
import { FloralDivider } from './FloralOrnaments';

export const CoupleWishes: React.FC = () => {
  const { wishes } = INVITATION_DATA;

  const wishContacts = [
    {
      name: 'Fahad Malik',
      whatsappNumber: '923244094758',
      displayNumber: '+92 324 409 4758',
    },
    {
      name: 'Shaheen Irfan',
      whatsappNumber: '923259586219',
      displayNumber: '+92 325 958 6219',
    },
  ];
  const [modalOpen, setModalOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedKeepsake, setSavedKeepsake] = useState<{
    name: string;
    message: string;
  } | null>(null);

  const formattedWishText = () => {
    const sender = guestName.trim() || 'A Well-Wisher';
    const body =
      wishMessage.trim() ||
      'May Allah bless Ayesha and Taha with endless love, joy, and barakah. Ameen.';

    return `Assalamu Alaikum! Warm wishes for Ayesha & Taha from ${sender}:\n\n"${body}"`;
  };

  const buildWhatsAppHref = (whatsappNumber: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedWishText())}`;

  const handleCopyWish = async () => {
    try {
      await navigator.clipboard.writeText(formattedWishText());
      setCopied(true);

      setSavedKeepsake({
        name: guestName.trim() || 'Guest Blessing',
        message:
          wishMessage.trim() ||
          'May Allah bless Ayesha and Taha with endless love, joy, and barakah. Ameen.',
      });

      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setSavedKeepsake({
        name: guestName.trim() || 'Guest Blessing',
        message:
          wishMessage.trim() ||
          'May Allah bless Ayesha and Taha with endless love, joy, and barakah. Ameen.',
      });
    }
  };

  return (
    <section
      id="wishes"
      aria-label="A Wish for the Couple"
      className="relative w-full overflow-hidden pt-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-4 sm:mx-5 overflow-hidden rounded-t-[13rem] border border-[#B58B50]/85 bg-[#FFF9F1] shadow-[0_14px_42px_rgba(87,55,68,0.14)]"
      >
        <div className="relative w-full aspect-[2/3] overflow-hidden">
          <motion.img
            src={ASSETS.coupleSeated}
            alt="Seated Muslim bride and groom with traditional Nikah screen beneath pink rose arch, golden lanterns, and Mughal architecture"
            loading="lazy"
            initial={{ scale: 1.04 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[13rem] ring-1 ring-inset ring-[#B58B50]/55"
          />

          <div className="absolute inset-x-0 top-[16.5%] sm:top-[17.5%] px-14 text-center flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="font-editorial text-base sm:text-lg font-semibold uppercase tracking-[0.14em] text-[#573744] leading-snug"
            >
              {wishes.heading}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="my-2 h-[1px] w-20 gold-hairline"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="max-w-[215px] sm:max-w-[240px] space-y-1.5 font-editorial italic text-[12px] sm:text-[13.5px] font-medium text-[#573744] leading-snug"
            >
              <p>{wishes.paragraph1}</p>
              <p>{wishes.paragraph2}</p>
              <p className="not-italic font-label text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#966D37] pt-1">
                {wishes.ameen}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="stationery-insert border-t border-[#B58B50]/45 px-6 pt-7 pb-24 text-center">
          {savedKeepsake && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 mx-auto max-w-xs border border-[#B58B50]/70 bg-[#F6E5EA]/85 px-4 py-3 text-center"
            >
              <p className="font-label text-[9px] font-semibold uppercase tracking-[0.2em] text-[#966D37] mb-1">
                Prepared Blessing ({savedKeepsake.name})
              </p>
              <p className="font-editorial italic text-base text-[#573744]">
                &ldquo;{savedKeepsake.message}&rdquo;
              </p>
            </motion.div>
          )}

          <motion.button
            type="button"
            onClick={() => setModalOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 border border-[#B58B50] bg-[#FFF9F1] px-7 py-2.5 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#573744] transition hover:bg-[#F2D5DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B50]"
          >
            <Send className="h-3.5 w-3.5 text-[#966D37]" aria-hidden="true" />
            <span>{wishes.buttonLabel}</span>
          </motion.button>

          <FloralDivider className="my-7" />

          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.28em] text-[#966D37]">
            {wishes.signOffLabel}
          </p>

          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="mt-2 font-script text-4xl sm:text-5xl text-[#573744]"
          >
            {wishes.signOffNames}
          </motion.p>

          <a
            href="#islamic-verse"
            className="mt-6 inline-flex items-center gap-1.5 font-label text-[9px] font-semibold uppercase tracking-[0.22em] text-[#573744] hover:text-[#92566D] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B50] px-3 py-1"
          >
            <ArrowUp className="h-3 w-3 text-[#966D37]" aria-hidden="true" />
            <span>Return to Beginning</span>
          </a>
        </div>
      </motion.div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#573744]/45 p-4 backdrop-blur-[3px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wishes-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-sm border border-[#B58B50] bg-[#FFF9F1] p-6 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close wishes dialog"
                className="absolute top-3.5 right-3.5 p-1 text-[#573744]/75 hover:text-[#573744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58B50]"
              >
                <X className="h-4 w-4" />
              </button>

              <h3
                id="wishes-modal-title"
                className="font-editorial text-2xl font-semibold text-[#573744] text-center"
              >
                Send Your Wishes
              </h3>

              <p className="mt-1 text-center font-editorial italic text-sm text-[#573744]">
                Your dua opens directly in WhatsApp and reaches the family.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="guest-wish-name"
                    className="block font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#966D37] mb-1"
                  >
                    Your Name
                  </label>

                  <input
                    id="guest-wish-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Mr. & Mrs. Tariq"
                    className="w-full border border-[#B58B50]/70 bg-[#FFF9F1] px-3 py-2 font-editorial text-base text-[#573744] placeholder:text-[#806A70] focus:border-[#573744] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-wish-text"
                    className="block font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#966D37] mb-1"
                  >
                    Your Dua or Message
                  </label>

                  <textarea
                    id="guest-wish-text"
                    rows={3}
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    placeholder="May Allah bless Ayesha & Taha with barakah, love, and happiness..."
                    className="w-full border border-[#B58B50]/70 bg-[#FFF9F1] px-3 py-2 font-editorial text-base text-[#573744] placeholder:text-[#806A70] focus:border-[#573744] focus:outline-none"
                  />
                </div>

                <div className="pt-1 space-y-2.5">
                  <p className="font-label text-[9px] font-semibold uppercase tracking-[0.18em] text-[#573744] text-center">
                    Send Directly via WhatsApp
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {wishContacts.map((contact) => (
                      <a
                        key={contact.whatsappNumber}
                        href={buildWhatsAppHref(contact.whatsappNumber)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#92566D] bg-[#F2D5DF]/85 px-3 py-2 font-label text-[10px] font-semibold text-[#573744] transition hover:bg-[#F2D5DF]"
                      >
                        <Send className="h-3 w-3" />
                        <span>{contact.name}</span>
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyWish}
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#B58B50] bg-[#FFF9F1] px-4 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#573744] transition hover:bg-[#F2D5DF]/65"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#966D37]" />
                        <span>Copied &amp; Preview Saved</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#966D37]" />
                        <span>Copy Wish Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
