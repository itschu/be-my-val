import { useState, useRef, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { appConfig } from '../data/config';

interface FinalQuestionProps {
  onYes: () => void;
}

export const FinalQuestion = ({ onYes }: FinalQuestionProps) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const playfulMessages = appConfig.messages.playfulNoMessages;

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    gsap.set(contentRef.current, { opacity: 0, y: 50 });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      end: 'top 30%',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(contentRef.current, {
          opacity: progress,
          y: 50 * (1 - progress),
          duration: 0.1,
          overwrite: true,
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();

    const maxX = containerRect.width - 120;
    const maxY = containerRect.height - 60;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoButtonPosition({ x: newX, y: newY });
    setMessageIndex((prev) => (prev + 1) % playfulMessages.length);
  }, [playfulMessages.length]);

  const handleNoMouseEnter = useCallback(() => {
    moveNoButton();
  }, [moveNoButton]);

  const handleNoTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      moveNoButton();
    },
    [moveNoButton]
  );

  const handleNoKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      e.preventDefault();
      moveNoButton();
    },
    [moveNoButton]
  );

  const handleNoClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      moveNoButton();
    },
    [moveNoButton]
  );

  const handleYesClick = () => {
    gsap.to(contentRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      onComplete: onYes,
    });
  };

  return (
    <div
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 py-20 snap-section relative"
      style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #16213e 50%, #0f3460 100%)',
      }}
    >
      {/* Ambient glows */}
      <div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'rgba(232, 180, 184, 0.2)' }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(0, 212, 255, 0.15)' }}
      />

      {/* Stars */}
      <div className="absolute inset-0 stars-bg opacity-50" />

      <div ref={contentRef} className="text-center max-w-4xl mx-auto relative z-10">
        {/* Decorative top */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div 
              className="h-px w-20"
              style={{ background: 'linear-gradient(90deg, transparent, #e8b4b8, transparent)' }}
            />
            <span className="text-4xl">💝</span>
            <div 
              className="h-px w-20"
              style={{ background: 'linear-gradient(90deg, transparent, #e8b4b8, transparent)' }}
            />
          </div>
        </div>

        {/* Question */}
        <h2 
          className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl italic leading-tight mb-16"
          style={{
            background: 'linear-gradient(135deg, #f0f0f0 0%, #e8b4b8 50%, #d4af37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 60px rgba(232, 180, 184, 0.3)',
          }}
        >
          {appConfig.messages.finalQuestion}
        </h2>

        {/* Buttons Container */}
        <div
          ref={containerRef}
          className="relative flex items-center justify-center gap-8 md:gap-16 min-h-[200px]"
        >
          {/* Yes Button */}
          <div className="relative group">
            {/* Glow effect */}
            <div 
              className="absolute inset-0 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, #e8b4b8 0%, #d4af37 100%)',
              }}
            />

            <button
              onClick={handleYesClick}
              className="relative btn-elegant text-[#0a0a0f] font-display text-xl md:text-2xl px-12 py-5"
            >
              <span className="flex items-center gap-3">
                <span>Yes</span>
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* No Button */}
          <div className="relative">
            {/* Playful message bubble - BIGGER */}
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1a1a2e]/95 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-2xl transition-all duration-300 border border-[#e8b4b8]/20"
              key={messageIndex}
              style={{
                animation: 'float 2s ease-in-out infinite',
              }}
            >
              <span 
                className="font-display text-xl md:text-2xl italic"
                style={{
                  background: 'linear-gradient(135deg, #e8b4b8 0%, #00d4ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {playfulMessages[messageIndex]}
              </span>
              {/* Speech bubble tail */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[12px] border-transparent border-t-[#1a1a2e]/95" />
            </div>

            <button
              onClick={handleNoClick}
              onMouseEnter={handleNoMouseEnter}
              onTouchStart={handleNoTouchStart}
              onKeyDown={handleNoKeyDown}
              onFocus={handleNoMouseEnter}
              tabIndex={-1}
              aria-hidden="true"
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="bg-[#2a2a3e] text-[#888] font-display text-lg md:text-xl px-8 py-4 rounded-full shadow-lg cursor-not-allowed select-none hover:bg-[#33334e] border border-[#444]/30"
            >
              No
            </button>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-12">
          <svg
            className="w-32 h-8 mx-auto"
            viewBox="0 0 100 20"
            fill="none"
          >
            <path
              d="M0 10 Q25 0 50 10 Q75 20 100 10"
              stroke="#e8b4b8"
              strokeWidth="1"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
