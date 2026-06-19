"use client";

import { motion } from "framer-motion";

export function PhoneMockup({
  label,
  sublabel,
  gradient = "from-accent/20 to-sky-500/20",
  className = "",
}: {
  label: string;
  sublabel?: string;
  gradient?: string;
  className?: string;
}) {
  return (
    <div className={`phone-mockup glow-sm ${className}`}>
      <div
        className={`relative w-full aspect-9/19.5 rounded-4xl overflow-hidden bg-linear-to-br ${gradient} flex flex-col items-center justify-center gap-3`}
      >
        {/* Status bar */}
        <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-8 pt-2">
          <span className="text-[10px] text-foreground/30 font-mono">9:41</span>
          <div className="flex gap-1.5">
            <div className="w-3.5 h-2 rounded-sm bg-foreground/10" />
            <div className="w-3.5 h-2 rounded-sm bg-foreground/10" />
            <div className="w-5 h-2.5 rounded-sm bg-foreground/15" />
          </div>
        </div>

        {/* Placeholder content */}
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <motion.div
            className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/15 flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(33,150,243,0.5)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </motion.div>
          <p className="text-xs font-medium text-foreground/50">{label}</p>
          {sublabel && (
            <p className="text-[10px] text-foreground/30">{sublabel}</p>
          )}
        </div>

        {/* Decorative UI elements */}
        <div className="absolute bottom-6 left-4 right-4 space-y-2">
          <div className="h-2 bg-foreground/5 rounded-full w-3/4" />
          <div className="h-2 bg-foreground/5 rounded-full w-1/2" />
          <div className="h-8 bg-foreground/5 rounded-xl mt-3" />
        </div>
      </div>
    </div>
  );
}

export function PhoneMockupGroup() {
  return (
    <div className="relative flex items-center justify-center gap-6">
      {/* Left phone - tilted */}
      <motion.div
        className="hidden md:block -rotate-6 scale-90 opacity-70"
        initial={{ opacity: 0, x: -50, rotate: -12 }}
        animate={{ opacity: 0.7, x: 0, rotate: -6 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <PhoneMockup
          label="Find Your Ride"
          sublabel="Smart matching"
          gradient="from-sky-500/15 to-cyan-500/15"
          className="w-50"
        />
      </motion.div>

      {/* Center phone - main */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <PhoneMockup
          label="App Screenshot"
          sublabel="Coming soon"
          gradient="from-accent/15 to-blue-400/15"
          className="w-60 md:w-65"
        />
      </motion.div>

      {/* Right phone - tilted */}
      <motion.div
        className="hidden md:block rotate-6 scale-90 opacity-70"
        initial={{ opacity: 0, x: 50, rotate: 12 }}
        animate={{ opacity: 0.7, x: 0, rotate: 6 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <PhoneMockup
          label="Group Chat"
          sublabel="Stay connected"
          gradient="from-teal-500/15 to-emerald-500/15"
          className="w-50"
        />
      </motion.div>
    </div>
  );
}
