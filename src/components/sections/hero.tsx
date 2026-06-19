"use client";

import { motion } from "framer-motion";
import { FadeIn, FloatingElement } from "../animations";
import { ScreenshotMockup } from "../screenshot-mockup";
import { MapPin, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg noise">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-125 h-125 bg-accent/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-teal-500/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 flex flex-col items-center text-center gap-8">
        {/* Badge */}
        <FadeIn delay={0.1}>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-medium"
            animate={{ borderColor: ["rgba(33,150,243,0.2)", "rgba(33,150,243,0.4)", "rgba(33,150,243,0.2)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Coming Soon
          </motion.div>
        </FadeIn>

        {/* Headline */}
        <FadeIn delay={0.2}>
          <h1 id="hero-heading" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] max-w-4xl">
            Your Campus, <span className="gradient-text">Your Ride,</span> Your Way
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn delay={0.35}>
          <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
            Carvaan is the smart ride-sharing app built exclusively for university students.
            Share rides, split costs, and travel with people who match your vibe.
          </p>
        </FadeIn>

        {/* CTA Buttons */}
        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#waitlist"
              className="group relative px-8 py-3.5 rounded-full bg-accent text-white font-medium text-base overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(33,150,243,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <MapPin size={18} />
                Join the Waitlist
              </span>
              <div className="absolute inset-0 bg-accent-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a
              href="#features"
              className="px-8 py-3.5 rounded-full border border-border text-foreground font-medium text-base hover:bg-surface-light transition-colors duration-200"
            >
              Learn More
            </a>
          </div>
        </FadeIn>

        {/* Phone mockups */}
        <div className="mt-12 md:mt-16">
          <FloatingElement duration={8} distance={10}>
            <div className="relative flex items-center justify-center gap-4 md:gap-6">
              {/* Left phone - tilted */}
              <motion.div
                className="hidden md:block -rotate-6 scale-90 opacity-70"
                initial={{ opacity: 0, x: -50, rotate: -12 }}
                animate={{ opacity: 0.7, x: 0, rotate: -6 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <ScreenshotMockup
                  screenshotSrc="/screenshots/go-green.png"
                  alt="Go Green"
                  className="w-48 md:w-56"
                />
              </motion.div>

              {/* Center phone - main */}
              <motion.div
                className="relative z-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <ScreenshotMockup
                  screenshotSrc="/screenshots/trusted-community.png"
                  alt="Trusted Community"
                  className="w-56 md:w-64"
                />
              </motion.div>

              {/* Right phone - tilted */}
              <motion.div
                className="hidden md:block rotate-6 scale-90 opacity-70"
                initial={{ opacity: 0, x: 50, rotate: 12 }}
                animate={{ opacity: 0.7, x: 0, rotate: 6 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <ScreenshotMockup
                  screenshotSrc="/screenshots/new-connections.png"
                  alt="New Connections"
                  className="w-48 md:w-56"
                />
              </motion.div>
            </div>
          </FloatingElement>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#features"
          aria-label="Scroll to features"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-foreground transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={20} />
        </motion.a>
      </div>
    </section>
  );
}
