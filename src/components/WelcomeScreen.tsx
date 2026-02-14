import { useEffect, useState, useRef } from 'react';
import { appConfig } from '../data/config';
import { gsap } from 'gsap';

interface WelcomeScreenProps {
  onBegin: () => void;
  isVisible: boolean;
}

export const WelcomeScreen = ({ onBegin, isVisible }: WelcomeScreenProps) => {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isVisible) {
      setIsFadingOut(true);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Entrance animations
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      decorRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.3'
      );

    return () => {
      tl.kill();
    };
  }, []);

  const handleTransitionEnd = () => {
    if (!isVisible) {
      setIsFadingOut(false);
    }
  };

  const handleBegin = () => {
    gsap.to(buttonRef.current, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: onBegin,
    });
  };

  if (!isVisible && !isFadingOut) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-1000 ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #1a1a2e 100%)',
      }}
      onTransitionEnd={handleTransitionEnd}
    >
      {/* Ambient decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating orbs */}
        <div className="absolute top-[15%] left-[10%] w-96 h-96 rounded-full bg-[#b829dd] opacity-15 blur-[120px] animate-float" />
        <div className="absolute bottom-[20%] right-[15%] w-[500px] h-[500px] rounded-full bg-[#00d4ff] opacity-10 blur-[150px] animate-float-reverse" />
        <div className="absolute top-[60%] left-[60%] w-80 h-80 rounded-full bg-[#e8b4b8] opacity-10 blur-[100px] animate-float-slow" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Decorative geometric elements */}
        <div 
          className="absolute top-16 left-16 w-20 h-20 opacity-20"
          style={{ 
            border: '1px solid #e8b4b8',
            borderRadius: '50% 0 50% 0',
            boxShadow: '0 0 30px rgba(232, 180, 184, 0.3)',
          }}
        />
        <div 
          className="absolute bottom-16 right-16 w-16 h-16 opacity-20 rotate-45"
          style={{ 
            border: '1px solid #00d4ff',
            boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)',
          }}
        />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: i % 2 === 0 ? '#e8b4b8' : '#00d4ff',
              top: `${15 + Math.random() * 70}%`,
              left: `${10 + Math.random() * 80}%`,
              opacity: 0.4,
              boxShadow: `0 0 10px ${i % 2 === 0 ? '#e8b4b8' : '#00d4ff'}`,
              animation: `float ${5 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        {/* Decorative top element */}
        <div ref={decorRef} className="mb-10">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div 
              className="h-px w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #e8b4b8, transparent)' }}
            />
            <span 
              className="text-xs tracking-[0.4em] uppercase font-modern"
              style={{ color: '#e8b4b8' }}
            >
              An Interactive Experience
            </span>
            <div 
              className="h-px w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #e8b4b8, transparent)' }}
            />
          </div>
          <div 
            className="text-4xl animate-pulse"
            style={{ 
              background: 'linear-gradient(135deg, #e8b4b8 0%, #00d4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ✦
          </div>
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight"
          style={{
            background: 'linear-gradient(135deg, #f0f0f0 0%, #e8b4b8 50%, #d4af37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 60px rgba(232, 180, 184, 0.3)',
          }}
        >
          <span className="italic">{appConfig.messages.welcomeTitle}</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-body text-xl md:text-2xl text-[#888] mb-14 leading-relaxed font-light"
        >
          {appConfig.messages.welcomeSubtitle}
        </p>

        {/* Begin Button */}
        <div className="relative inline-block">
          {/* Button glow effect */}
          <div 
            className="absolute inset-0 rounded-full blur-xl opacity-40 animate-pulse"
            style={{
              background: 'linear-gradient(135deg, #e8b4b8 0%, #d4af37 100%)',
            }}
          />

          <button
            ref={buttonRef}
            onClick={handleBegin}
            className="relative btn-elegant text-[#0a0a0f] font-medium tracking-wider"
          >
            <span className="relative z-10">Begin the Journey</span>
          </button>
        </div>

        {/* Music note */}
        <p className="mt-10 text-[#666] text-sm font-body italic flex items-center justify-center gap-3">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
            />
          </svg>
          Music will accompany your experience
        </p>
      </div>
    </div>
  );
};
