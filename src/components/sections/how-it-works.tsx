"use client";

import { FadeIn, ScaleIn } from "../animations";
import { UserPlus, Search, UsersRound, Car } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Sign Up & Verify",
    description:
      "Create your account and verify your university ID. Our automated verification flow ensures only real students join the platform.",
  },
  {
    icon: Search,
    step: "02",
    title: "Post Your Ride",
    description:
      "Enter your pickup and drop-off points, select your travel time, and set your ride preferences for the best experience.",
  },
  {
    icon: UsersRound,
    step: "03",
    title: "Get Matched",
    description:
      "Our smart algorithm finds compatible riders heading your way. Get grouped with people who share your route and preferences.",
  },
  {
    icon: Car,
    step: "04",
    title: "Ride Together",
    description:
      "Track your ride in real-time, chat with your group, and split the fare automatically. Arrive safely and save money.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative py-28 md:py-36 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              How It Works
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              id="how-it-works-heading"
              className="text-4xl md:text-5xl font-bold tracking-tight mt-4"
            >
              Four simple steps to{" "}
              <span className="gradient-text">your next ride</span>
            </h2>
          </FadeIn>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => (
            <ScaleIn key={step.step} delay={i * 0.15}>
              <div className="relative text-center group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-px bg-linear-to-r from-border to-transparent" />
                )}

                {/* Icon circle */}
                <div className="relative mx-auto w-20 h-20 rounded-2xl bg-white border border-border flex items-center justify-center mb-6 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/5 transition-all duration-300">
                  <step.icon className="text-accent" size={28} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
