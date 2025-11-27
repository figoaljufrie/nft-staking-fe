"use client";

import { AnimatePresence } from "framer-motion";
import CTASection from "./sections/cta/ctaSection";
import FloatingCardsSection from "./sections/floating/floatingCardSection";
import { HeroSection } from "./sections/hero/heroSection";
import HorizontalScrollSection from "./sections/horizontal-info/horizontalSection";
import NavigationSection from "./sections/navigation/navigateSection";

interface Props {
  scrollProgress: number;
}

export default function ContentOverlay({ scrollProgress }: Props) {
  const sectionProgress = (start: number, end: number) => {
    if (scrollProgress < start) return 0;
    if (scrollProgress > end) return 1;
    return (scrollProgress - start) / (end - start);
  };

  const heroRange = { start: 0, end: 0.2 };
  const featuresRange = { start: 0.2, end: 0.5 };
  const ctaRange = { start: 0.5, end: 0.65 };
  const floatingRange = { start: 0.65, end: 0.8 };
  const navigationRange = { start: 0.8, end: 1 };

  const heroProgress = sectionProgress(heroRange.start, heroRange.end);
  const featuresProgress = sectionProgress(
    featuresRange.start,
    featuresRange.end
  );
  const floatingProgress = sectionProgress(
    floatingRange.start,
    floatingRange.end
  );
  const navigationProgress = sectionProgress(
    navigationRange.start,
    navigationRange.end
  );

  return (
    <div className="fixed inset-0 pointer-events-none">
      {scrollProgress < featuresRange.start && (
        <div className="fixed inset-0">
          <HeroSection scrollProgress={heroProgress} />
        </div>
      )}

      {scrollProgress >= heroRange.end && scrollProgress < ctaRange.start && (
        <div
          className="fixed inset-0"
          style={{
            pointerEvents: "auto",
            zIndex: 10,
          }}
        >
          <HorizontalScrollSection sectionProgress={featuresProgress} />
        </div>
      )}

      {scrollProgress >= ctaRange.start &&
        scrollProgress < floatingRange.start && (
          <div
            className="fixed inset-0"
            style={{ pointerEvents: "auto", zIndex: 10 }}
          >
            <CTASection
              sectionProgress={sectionProgress(ctaRange.start, ctaRange.end)}
            />
          </div>
        )}

      {/* Fixed transition between floating cards and navigation hub */}
      <AnimatePresence mode="wait">
        {scrollProgress >= floatingRange.start &&
          scrollProgress < navigationRange.start && (
            <div
              key="floating-cards"
              className="fixed inset-0"
              style={{ pointerEvents: "auto", zIndex: 10 }}
            >
              <FloatingCardsSection scrollProgress={floatingProgress} />
            </div>
          )}

        {scrollProgress >= navigationRange.start &&
          scrollProgress <= navigationRange.end && (
            <div
              key="navigation-hub"
              className="fixed inset-0"
              style={{ pointerEvents: "auto", zIndex: 20 }}
            >
              <NavigationSection scrollProgress={navigationProgress} />
            </div>
          )}
      </AnimatePresence>
    </div>
  );
}
