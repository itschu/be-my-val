import { useMemo, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PolaroidAsset, PolaroidPlacement } from '../types';

interface PolaroidLayerProps {
  assets: PolaroidAsset[];
  sectionIds: string[];
  isMobile: boolean;
}

// Generate random placements for polaroids - MORE per section
const generatePlacements = (
  assets: PolaroidAsset[],
  sectionIds: string[],
  isMobile: boolean
): PolaroidPlacement[] => {
  const placements: PolaroidPlacement[] = [];

  // On mobile, show more but still filter
  const visibleAssets = isMobile
    ? assets.filter((a) => a.importance === 'high')
    : assets;

  // Show MULTIPLE polaroids per section - up to 3 per section
  const polaroidsPerSection = isMobile ? 1 : 3;

  sectionIds.forEach((sectionId, sectionIndex) => {
    // Get assets for this section (cycle through available assets)
    const sectionAssets: PolaroidAsset[] = [];
    for (let i = 0; i < polaroidsPerSection; i++) {
      const assetIndex = (sectionIndex * polaroidsPerSection + i) % visibleAssets.length;
      const asset = visibleAssets[assetIndex];
      if (asset && !sectionAssets.find(a => a.id === asset.id)) {
        sectionAssets.push(asset);
      }
    }

    // Place polaroids around this section
    sectionAssets.forEach((asset, assetIndex) => {
      // Position polaroids at different heights and sides
      const side = assetIndex % 2 === 0 ? 'left' : 'right';
      const heightPosition = 20 + (assetIndex * 25) + (Math.random() * 10);
      
      let xPct: number;
      if (side === 'left') {
        xPct = 3 + Math.random() * 18;
      } else {
        xPct = 79 + Math.random() * 18;
      }

      // Alternate between portrait and landscape
      const isPortrait = Math.random() > 0.4;

      placements.push({
        assetId: asset.id,
        sectionId,
        xPct,
        yPct: heightPosition,
        rotationDeg: -15 + Math.random() * 30,
        zIndex: 10 + assetIndex,
        hidden: false,
        isPortrait,
      });
    });
  });

  return placements;
};

export const PolaroidLayer = ({
  assets,
  sectionIds,
  isMobile,
}: PolaroidLayerProps) => {
  const placements = useMemo(
    () => generatePlacements(assets, sectionIds, isMobile),
    [assets, sectionIds, isMobile]
  );

  const polaroidRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    polaroidRefs.current.forEach((polaroid, index) => {
      if (!polaroid) return;

      const placement = placements[index];
      if (!placement) return;

      const section = document.querySelector(
        `[data-section-id="${placement.sectionId}"]`
      );
      if (!section) return;

      // Set initial state
      gsap.set(polaroid, {
        opacity: 0,
        scale: 0.5,
        y: 100,
        rotation: placement.rotationDeg - 15,
      });

      // Entrance animation - staggered within section
      const entranceTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        end: 'top 35%',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          // Stagger based on index within section
          const staggerDelay = (index % 3) * 0.1;
          const adjustedProgress = Math.max(0, Math.min(1, (progress - staggerDelay) / (1 - staggerDelay)));
          
          gsap.to(polaroid, {
            opacity: adjustedProgress,
            scale: 0.5 + 0.5 * adjustedProgress,
            y: 100 * (1 - adjustedProgress),
            rotation: placement.rotationDeg - 15 + 15 * adjustedProgress,
            duration: 0.1,
            overwrite: true,
          });
        },
      });

      triggers.push(entranceTrigger);

      // Parallax effect - different speeds for depth
      const parallaxTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress - 0.5;
          const speed = 20 + (index % 3) * 15; // Varying speeds
          gsap.to(polaroid, {
            y: progress * speed,
            duration: 0.1,
            overwrite: 'auto',
          });
        },
      });

      triggers.push(parallaxTrigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [placements]);

  const getAssetById = (id: string): PolaroidAsset | undefined => {
    return assets.find((a) => a.id === id);
  };

  return (
    <>
      {placements.map((placement, index) => {
        const asset = getAssetById(placement.assetId);
        if (!asset || placement.hidden) return null;

        // @ts-ignore
        const isPortrait = placement.isPortrait;

        return (
          <div
            key={`${placement.assetId}-${placement.sectionId}`}
            ref={(el) => {
              polaroidRefs.current[index] = el;
            }}
            className="polaroid-premium absolute cursor-pointer"
            data-section-id={placement.sectionId}
            style={{
              left: `${placement.xPct}%`,
              top: `${placement.yPct}%`,
              zIndex: placement.zIndex,
              transform: `translate(-50%, -50%) rotate(${placement.rotationDeg}deg)`,
            }}
          >
            <div
              className={`relative overflow-hidden shadow-2xl ${
                isPortrait ? 'w-28 md:w-36' : 'w-36 md:w-48'
              }`}
            >
              <img
                src={asset.src}
                alt={asset.alt}
                className={`w-full object-cover ${
                  isPortrait ? 'h-36 md:h-44' : 'h-24 md:h-32'
                }`}
                loading="lazy"
              />
              {/* Vignette overlay */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_30px_rgba(0,0,0,0.2)]" />
              {/* Subtle glow */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* Caption area */}
            <div className="absolute bottom-2 left-0 right-0 text-center">
              <span className="font-modern text-[#666] text-[10px] uppercase tracking-widest">
                {asset.alt}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
};
