"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "../animations";

const stats = [
  { value: "60%", label: "Average savings per ride" },
  { value: "< 5min", label: "Average match time" },
  { value: "24/7", label: "Live support & safety" },
];

export function Stats() {
  return (
    <section className="relative py-20 md:py-28 bg-surface-light border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 md:gap-12" staggerDelay={0.1}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <FadeIn>
                <div className="text-5xl md:text-5xl font-bold gradient-text mb-2 whitespace-nowrap">
                  {stat.value}
                </div>
                <p className="text-muted text-sm">{stat.label}</p>
              </FadeIn>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
