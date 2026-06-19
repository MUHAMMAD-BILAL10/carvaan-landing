"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "../animations";
import { ScreenshotMockup } from "../screenshot-mockup";

const screens = [
  {
    label: "Smart Matching",
    src: "/screenshots/smart-matching.png",
  },
  {
    label: "Feed",
    src: "/screenshots/feed.png",
  },
  {
    label: "Chats",
    src: "/screenshots/chats.png",
  },
  {
    label: "Notifications",
    src: "/screenshots/notifications.png",
  },
  {
    label: "Verified",
    src: "/screenshots/verified.png",
  },
];

export function Screenshots() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = () => {
      const itemWidth = el.scrollWidth / screens.length;
      if (itemWidth <= 0) return;
      const idx = Math.round(el.scrollLeft / itemWidth);
      setActiveIndex(Math.min(Math.max(idx, 0), screens.length - 1));
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const scrollToIndex = (i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const itemWidth = el.scrollWidth / screens.length;
    el.scrollTo({ left: itemWidth * i, behavior: "smooth" });
  };

  return (
    <section id="screenshots" aria-labelledby="screenshots-heading" className="relative py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              App Preview
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 id="screenshots-heading" className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
              A glimpse of{" "}
              <span className="gradient-text">what&apos;s coming</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-muted text-lg mt-5">
              Beautifully designed screens that make ride-sharing a breeze.
              Here&apos;s a preview of what you&apos;ll experience.
            </p>
          </FadeIn>
        </div>

        {/* Screenshot grid — full-width snap-scroll on mobile, grid from sm+ */}
        <div className="-mx-6 sm:mx-0">
          <div
            ref={scrollRef}
            className="overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-hide"
          >
            <StaggerContainer
              className="flex sm:grid sm:grid-cols-5 sm:gap-4 md:gap-6 max-w-6xl sm:mx-auto pb-4 sm:pb-0"
              staggerDelay={0.12}
            >
              {screens.map((screen) => (
                <StaggerItem
                  key={screen.label}
                  className="shrink-0 w-full px-12 snap-center sm:w-auto sm:px-0"
                >
                  <ScreenshotMockup
                    screenshotSrc={screen.src}
                    alt={screen.label}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Scroll indicator — mobile only */}
          <div className="flex flex-col items-center gap-3 mt-6 sm:hidden">
            <div className="flex items-center gap-2" role="tablist" aria-label="Screenshot pagination">
              {screens.map((screen, i) => (
                <button
                  key={screen.label}
                  type="button"
                  role="tab"
                  aria-label={`Go to ${screen.label}`}
                  aria-selected={i === activeIndex}
                  onClick={() => scrollToIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-zinc-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-muted text-xs">Swipe to explore</p>
          </div>
        </div>
      </div>
    </section>
  );
}
