import { forwardRef, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PoemSection as PoemSectionType } from '../types';

interface PoemSectionProps {
  section: PoemSectionType;
  index: number;
}

// Different accent colors for each section
const sectionAccents = [
  { primary: '#e8b4b8', secondary: '#00d4ff', glow: 'rgba(232, 180, 184, 0.3)' },
  { primary: '#00f5d4', secondary: '#b829dd', glow: 'rgba(0, 245, 212, 0.3)' },
  { primary: '#d4af37', secondary: '#ff006e', glow: 'rgba(212, 175, 55, 0.3)' },
  { primary: '#b829dd', secondary: '#00d4ff', glow: 'rgba(184, 41, 221, 0.3)' },
  { primary: '#ff006e', secondary: '#00f5d4', glow: 'rgba(255, 0, 110, 0.3)' },
  { primary: '#00d4ff', secondary: '#e8b4b8', glow: 'rgba(0, 212, 255, 0.3)' },
  { primary: '#f4e4c1', secondary: '#b829dd', glow: 'rgba(244, 228, 193, 0.3)' },
  { primary: '#e8b4b8', secondary: '#d4af37', glow: 'rgba(232, 180, 184, 0.3)' },
];

export const PoemSection = forwardRef<HTMLDivElement, PoemSectionProps>(
  ({ section, index }, ref) => {
    const lines = section.text.split('\\n');
    const containerRef = useRef<HTMLDivElement>(null);
    const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);
    const accent = sectionAccents[index % sectionAccents.length];

    useEffect(() => {
      if (!containerRef.current) return;

      const triggers: ScrollTrigger[] = [];

      linesRef.current.forEach((line, lineIndex) => {
        if (!line) return;

        gsap.set(line, {
          opacity: 0,
          y: 60,
          rotateX: -20,
        });

        const trigger = ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            const lineDelay = lineIndex * 0.12;
            const adjustedProgress = Math.max(0, Math.min(1, (progress - lineDelay) / (1 - lineDelay)));

            gsap.to(line, {
              opacity: adjustedProgress,
              y: 60 * (1 - adjustedProgress),
              rotateX: -20 * (1 - adjustedProgress),
              duration: 0.1,
              overwrite: true,
            });
          },
        });

        triggers.push(trigger);
      });

      return () => {
        triggers.forEach((t) => t.kill());
      };
    }, []);

    return (
      <div
        ref={(el) => {
          if (typeof ref === 'function') {
            ref(el);
          } else if (ref) {
            ref.current = el;
          }
          containerRef.current = el;
        }}
        className={`min-h-screen flex items-center justify-center px-6 py-20 relative snap-section section-bg-${(index % 8) + 1} stars-bg`}
        data-section-id={section.id}
        style={{ perspective: '1000px' }}
      >
        {/* Ambient glow for this section */}
        <div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: accent.glow, opacity: 0.4 }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none"
          style={{ background: accent.secondary === '#00d4ff' ? 'rgba(0, 212, 255, 0.15)' : accent.secondary === '#b829dd' ? 'rgba(184, 41, 221, 0.15)' : 'rgba(0, 245, 212, 0.15)' }}
        />

        {/* Section number indicator - Modern style */}
        <div className="absolute top-8 left-8 hidden lg:block">
          <div 
            className="font-modern text-xs tracking-[0.4em] uppercase mb-2"
            style={{ color: accent.primary }}
          >
            Stanza
          </div>
          <span
            className="font-display text-7xl font-bold select-none"
            style={{ 
              color: 'transparent',
              WebkitTextStroke: `1px ${accent.primary}`,
              opacity: 0.3
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Poem text container */}
        <div className="max-w-4xl text-center poem-text-container relative z-20">
          {lines.map((line, lineIndex) => (
            <p
              key={lineIndex}
              ref={(el) => {
                linesRef.current[lineIndex] = el;
              }}
              className="font-display text-2xl md:text-3xl lg:text-4xl xl:text-5xl italic leading-relaxed mb-6"
              style={{
                color: '#f0f0f0',
                textShadow: `0 0 40px ${accent.glow}`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Decorative corner elements */}
        <div 
          className="absolute top-8 right-8 w-16 h-16 opacity-30"
          style={{ 
            border: `1px solid ${accent.primary}`,
            borderRadius: '50% 0 50% 0'
          }}
        />
        <div 
          className="absolute bottom-8 left-8 w-12 h-12 opacity-20"
          style={{ 
            border: `1px solid ${accent.secondary}`,
            borderRadius: '0 50% 0 50%'
          }}
        />

        {/* Bottom decorative line */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <div 
            className="w-16 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${accent.primary})` }}
          />
          <div 
            className="w-2 h-2 rotate-45"
            style={{ background: accent.primary }}
          />
          <div 
            className="w-16 h-px"
            style={{ background: `linear-gradient(90deg, ${accent.primary}, transparent)` }}
          />
        </div>
      </div>
    );
  }
);

PoemSection.displayName = 'PoemSection';
