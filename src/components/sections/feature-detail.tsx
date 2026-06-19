"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { FadeIn } from "../animations";
import { ScreenshotMockup } from "../screenshot-mockup";

interface FeatureDetailProps {
  id: string;
  label: string;
  title: ReactNode;
  description: string;
  highlights: { icon: LucideIcon; text: string }[];
  screenshotSrc?: string;
  screenshotAlt: string;
  reverse?: boolean;
  accentColor?: string;
}

export function FeatureDetail({
  id,
  label,
  title,
  description,
  highlights,
  screenshotSrc,
  screenshotAlt,
  reverse = false,
  accentColor = "text-accent",
}: FeatureDetailProps) {
  return (
    <section id={id} className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`flex flex-col items-center gap-12 lg:gap-20 ${
            reverse ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          {/* Text content */}
          <div className="flex-1 max-w-xl">
            <FadeIn direction={reverse ? "right" : "left"}>
              <span className={`text-sm font-semibold tracking-widest uppercase ${accentColor}`}>
                {label}
              </span>
            </FadeIn>

            <FadeIn delay={0.1} direction={reverse ? "right" : "left"}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-4 leading-tight">
                {title}
              </h2>
            </FadeIn>

            <FadeIn delay={0.2} direction={reverse ? "right" : "left"}>
              <p className="text-muted text-lg mt-5 leading-relaxed">
                {description}
              </p>
            </FadeIn>

            <FadeIn delay={0.3} direction={reverse ? "right" : "left"}>
              <ul className="mt-8 space-y-4">
                {highlights.map((item) => (
                  <li key={item.text} className="flex items-start gap-3.5">
                    <div className="mt-0.5 w-9 h-9 shrink-0 rounded-lg bg-accent/8 flex items-center justify-center">
                      <item.icon size={18} className="text-accent" />
                    </div>
                    <span className="text-foreground/80 text-sm leading-relaxed pt-1.5">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Phone mockup */}
          <div className="flex-1 flex justify-center">
            <FadeIn delay={0.2} direction={reverse ? "left" : "right"}>
              <ScreenshotMockup
                screenshotSrc={screenshotSrc}
                alt={screenshotAlt}
                className="w-64 sm:w-72 md:w-80"
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
