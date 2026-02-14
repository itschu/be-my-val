import { useEffect, useRef, useCallback } from 'react';
import Confetti from 'react-confetti';
import { gsap } from 'gsap';
import { appConfig } from '../data/config';

interface CelebrationOverlayProps {
  onReplay: () => void;
}

export const CelebrationOverlay = ({ onReplay }: CelebrationOverlayProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const tl = gsap.timeline();

    tl.fromTo(
      contentRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  const handleReplay = useCallback(() => {
    if (!contentRef.current) {
      onReplay();
      return;
    }

    gsap.to(contentRef.current, {
      opacity: 0,
      scale: 0.9,
      y: -30,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: onReplay,
    });
  }, [onReplay]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, rgba(10,10,15,0.98) 0%, rgba(26,26,46,0.98) 50%, rgba(22,33,62,0.98) 100%)',
      }}
    >
      {/* Confetti */}
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        recycle={true}
        numberOfPieces={150}
        gravity={0.15}
        colors={['#e8b4b8', '#d4af37', '#00d4ff', '#b829dd', '#00f5d4']}
        style={{ position: 'fixed', top: 0, left: 0, zIndex: 0 }}
      />

      {/* Ambient glow effects */}
      <div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px] animate-float"
        style={{ background: 'rgba(232, 180, 184, 0.2)' }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] animate-float-reverse"
        style={{ background: 'rgba(0, 212, 255, 0.15)' }}
      />

      {/* Stars */}
      <div className="absolute inset-0 stars-bg opacity-30" />

      {/* Content */}
      <div
        ref={contentRef}
        className="text-center px-4 relative z-10 max-w-3xl mx-auto"
      >
        {/* Decorative hearts */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <span 
            className="text-4xl animate-pulse"
            style={{ animationDelay: '0s' }}
          >
            ✨
          </span>
          <span 
            className="text-6xl animate-pulse"
            style={{ animationDelay: '0.2s' }}
          >
            💕
          </span>
          <span 
            className="text-4xl animate-pulse"
            style={{ animationDelay: '0.4s' }}
          >
            ✨
          </span>
        </div>

        {/* Main message */}
        <h2 
          className="font-display text-4xl md:text-5xl lg:text-6xl italic leading-tight mb-6"
          style={{
            background: 'linear-gradient(135deg, #f0f0f0 0%, #e8b4b8 50%, #d4af37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 60px rgba(232, 180, 184, 0.3)',
          }}
        >
          {appConfig.messages.celebration}
        </h2>

        {/* Subtitle */}
        <p className="font-body text-xl md:text-2xl text-[#888] mb-12 font-light">
          You&apos;ve made this the most special Valentine&apos;s Day
        </p>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div 
            className="h-px w-16"
            style={{ background: 'linear-gradient(90deg, transparent, #e8b4b8)' }}
          />
          <span className="text-3xl">🌹</span>
          <div 
            className="h-px w-16"
            style={{ background: 'linear-gradient(90deg, #e8b4b8, transparent)' }}
          />
        </div>

        {/* Replay Button */}
        <div className="relative inline-block group">
          <div 
            className="absolute inset-0 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
            style={{
              background: 'linear-gradient(135deg, #e8b4b8 0%, #d4af37 100%)',
            }}
          />

          <button
            onClick={handleReplay}
            className="relative btn-elegant text-[#0a0a0f] font-display text-lg px-10 py-4 flex items-center gap-3"
          >
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span>Experience Again</span>
          </button>
        </div>

        {/* Footer note */}
        <p className="mt-10 font-body text-sm text-[#666] italic">
          Made with love, just for you
        </p>
      </div>
    </div>
  );
};
