import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { poemSections } from './data/poem';
import { polaroidAssets } from './data/polaroids';
import { appConfig } from './data/config';
import { useAudioController } from './hooks/useAudioController';
import { WelcomeScreen } from './components/WelcomeScreen';
import { PoemSection } from './components/PoemSection';
import { PolaroidLayer } from './components/PolaroidLayer';
import { ProgressIndicator } from './components/ProgressIndicator';
import { FinalQuestion } from './components/FinalQuestion';
import { CelebrationOverlay } from './components/CelebrationOverlay';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [hasBegun, setHasBegun] = useState(false);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const mainRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { play } = useAudioController({
    audioSrc: appConfig.audio.src,
    volume: appConfig.audio.volume,
  });

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll lock effect with iOS-friendly approach
  useEffect(() => {
    let scrollTop = 0;

    if (!hasBegun) {
      scrollTop = window.scrollY || document.documentElement.scrollTop;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${scrollTop}px`;
      document.body.style.touchAction = 'none';
    } else {
      const scrollPosition = Math.abs(
        parseInt(document.body.style.top || '0', 10)
      );
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.body.style.touchAction = '';
      window.scrollTo(0, scrollPosition);
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.body.style.touchAction = '';
    };
  }, [hasBegun]);

  // Global snap scrolling setup
  useEffect(() => {
    if (!hasBegun) return;

    // Wait for all sections to be mounted
    const timer = setTimeout(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.snap-section');
      
      if (sections.length === 0) return;

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (progress: number) => {
            // Get all section triggers
            const sectionTriggers = sections.map(section => {
              const st = ScrollTrigger.getAll().find(s => s.trigger === section);
              return st ? st.start / ScrollTrigger.maxScroll(window) : 0;
            });
            
            // Add the final question position (after last section)
            sectionTriggers.push(1);
            
            // Find nearest snap point
            const snapPoints = sectionTriggers.filter(p => p <= 1);
            let nearest = snapPoints[0];
            let minDiff = Math.abs(progress - nearest);
            
            snapPoints.forEach(point => {
              const diff = Math.abs(progress - point);
              if (diff < minDiff) {
                minDiff = diff;
                nearest = point;
              }
            });
            
            return nearest;
          },
          duration: { min: 0.3, max: 0.6 },
          delay: 0,
          ease: 'power2.inOut',
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [hasBegun]);

  // Cleanup ScrollTriggers on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const handleBegin = () => {
    play();
    setTimeout(() => {
      setHasBegun(true);
    }, 100);
  };

  const handleYes = () => {
    setCelebrationActive(true);
  };

  const handleReplay = useCallback(() => {
    setCelebrationActive(false);
    setHasBegun(false);
    setCurrentSection(0);

    // Kill all ScrollTriggers
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Restart audio
    setTimeout(() => {
      play();
    }, 100);

    // Re-enable scroll lock and begin again
    setTimeout(() => {
      setHasBegun(true);
    }, 500);
  }, [play]);

  const sectionIds = poemSections.map((s) => s.id);

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#0a0a0f]">
      {/* Ambient Background - Always visible */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #0a0a0f 100%)',
          }}
        />

        {/* Floating ambient orbs */}
        <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#b829dd] opacity-10 blur-[150px] animate-float" />
        <div className="absolute top-[50%] right-[10%] w-[500px] h-[500px] rounded-full bg-[#00d4ff] opacity-10 blur-[120px] animate-float-reverse" />
        <div className="absolute bottom-[10%] left-[30%] w-[700px] h-[700px] rounded-full bg-[#e8b4b8] opacity-5 blur-[180px] animate-float-slow" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      {/* Welcome Screen */}
      {!hasBegun && (
        <WelcomeScreen onBegin={handleBegin} isVisible={!hasBegun} />
      )}

      {/* Main Content */}
      {hasBegun && (
        <>
          {/* Progress Indicator */}
          <ProgressIndicator
            totalSections={poemSections.length}
            currentSection={currentSection}
          />

          {/* Scroll Journey */}
          <main ref={mainRef} className="relative z-10">
            {/* Poem Sections */}
            {poemSections.map((section, index) => (
              <PoemSection
                key={section.id}
                ref={(el) => {
                  sectionRefs.current[index] = el;
                }}
                section={section}
                index={index}
              />
            ))}

            {/* Polaroid Layer - Fixed position to overlay all sections */}
            <div className="fixed inset-0 pointer-events-none z-20">
              <PolaroidLayer
                assets={polaroidAssets}
                sectionIds={sectionIds}
                isMobile={isMobile}
              />
            </div>

            {/* Final Question */}
            <FinalQuestion onYes={handleYes} />
          </main>
        </>
      )}

      {/* Celebration Overlay */}
      {celebrationActive && <CelebrationOverlay onReplay={handleReplay} />}
    </div>
  );
}

export default App;
