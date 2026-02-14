import type { FC } from 'react';

interface ProgressIndicatorProps {
  totalSections: number;
  currentSection: number;
}

export const ProgressIndicator: FC<ProgressIndicatorProps> = ({
  totalSections,
  currentSection,
}) => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      {/* Top decorative element */}
      <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#e8b4b8] to-transparent opacity-50" />

      {/* Dots */}
      <div className="flex flex-col gap-4">
        {Array.from({ length: totalSections }, (_, i) => (
          <div key={i} className="relative">
            {/* Active glow */}
            {i === currentSection && (
              <div 
                className="absolute inset-0 rounded-full blur-md animate-pulse"
                style={{ 
                  background: 'linear-gradient(135deg, #e8b4b8 0%, #d4af37 100%)',
                }}
              />
            )}

            <div
              className={`progress-dot-premium relative ${
                i === currentSection
                  ? 'active'
                  : i < currentSection
                  ? 'completed'
                  : ''
              }`}
              style={{
                width: i === currentSection ? '12px' : '8px',
                height: i === currentSection ? '12px' : '8px',
              }}
            />
          </div>
        ))}
      </div>

      {/* Bottom decorative element */}
      <div className="w-px h-10 bg-gradient-to-t from-transparent via-[#e8b4b8] to-transparent opacity-50" />

      {/* Section counter */}
      <div className="mt-4 text-center">
        <span 
          className="font-modern text-sm font-medium"
          style={{ 
            color: '#e8b4b8',
            textShadow: '0 0 10px rgba(232, 180, 184, 0.5)'
          }}
        >
          {String(currentSection + 1).padStart(2, '0')}
        </span>
        <div 
          className="w-8 h-px my-2 mx-auto"
          style={{ background: 'rgba(232, 180, 184, 0.3)' }}
        />
        <span className="font-modern text-xs text-[#666]">
          {String(totalSections).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};
