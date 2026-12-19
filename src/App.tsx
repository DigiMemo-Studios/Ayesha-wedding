import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { InvitationIntro } from './components/InvitationIntro';
import { IslamicVerse } from './components/IslamicVerse';
import { CoupleHero } from './components/CoupleHero';
import { InvitationSection } from './components/InvitationSection';
import { SaveTheDate } from './components/SaveTheDate';
import { CelebrationSection } from './components/CelebrationSection';
import { VenueSection } from './components/VenueSection';
import { CoupleWishes } from './components/CoupleWishes';
import { MusicPlayer } from './components/MusicPlayer';
import { SectionNavigation } from './components/SectionNavigation';
import { SectionBridge } from './components/FloralOrnaments';
import { AmbientPetals } from './components/AmbientPetals';
import { musicController } from './utils/ambientAudio';

export function App() {
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = musicController.subscribe(setMusicPlaying);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!invitationOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [invitationOpen]);

  const handleStartMusicAndOpen = () => {
    void musicController.play();
  };

  const handleFinishExit = () => {
    setInvitationOpen(true);
  };

  const handleToggleMusic = () => {
    void musicController.toggle();
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Continuous seamless paper background across the entire viewport */}
      <div className="min-h-screen w-full site-continuous-bg flex justify-center">
        <div className="relative w-full max-w-[440px] min-h-screen text-[#654653] shadow-[0_0_60px_rgba(101,70,83,0.18)] border-x border-[#C5A16A]/45">
          {/* Continuous Vertical Champagne-Gold Stationery Hairline Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[424px] border-x border-[#C5A16A]/20 z-30"
          />

          {/* Closed Pink Envelope & Wax Seal Intro */}
          <InvitationIntro
            isOpen={invitationOpen}
            onStartMusicAndOpen={handleStartMusicAndOpen}
            onFinishExit={handleFinishExit}
          />

          {/* Gentle Floating Petals & Golden Shimmer Motes */}
          {invitationOpen && <AmbientPetals count={14} />}

          {/* One Continuous Vertical Invitation Experience (Little Moments removed) */}
          <main className="relative z-10 pb-6">
            <IslamicVerse ready={invitationOpen} />
            <CoupleHero />
            <SectionBridge />
            <InvitationSection />
            <SectionBridge />
            <SaveTheDate />
            <SectionBridge />
            <CelebrationSection />
            <SectionBridge />
            <VenueSection />
            <SectionBridge />
            <CoupleWishes />
          </main>

          {/* Floating Music & Section Controls Aligned to Mobile Invitation Frame */}
          {invitationOpen && (
            <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-[440px] px-4 flex items-center justify-between">
              <MusicPlayer
                isPlaying={musicPlaying}
                onToggle={handleToggleMusic}
              />
              <SectionNavigation />
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
