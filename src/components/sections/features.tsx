"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "../animations";
import {
  Brain,
  Shield,
  MessageCircle,
  Navigation,
  Users,
  Banknote,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Smart Matching",
    description:
      "Our DBSCAN-based matching groups riders based on route, timing, and personal preferences like music taste and comfort level.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: Shield,
    title: "Verified Students Only",
    description:
      "Every user is verified through university ID scanning. Ride with people you can trust from your own campus community.",
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-100",
  },
  {
    icon: MessageCircle,
    title: "Group Chat",
    description:
      "Coordinate with your ride group in real-time. Discuss pickup spots, share updates, and make travel plans together.",
    color: "text-sky-600",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    icon: Navigation,
    title: "Live Tracking",
    description:
      "Track your ride in real-time with live GPS updates. Always know where your driver is and share your trip with friends.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: Users,
    title: "Preference Matching",
    description:
      "Set your preferences for music, temperature, smoking, and companion gender. We'll match you with like-minded riders.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: Banknote,
    title: "Fair Fare Splitting",
    description:
      "Automatic fare calculation and splitting among group members. Save up to 60% compared to riding alone.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Features
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 id="features-heading" className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
              Everything you need for{" "}
              <span className="gradient-text">smarter rides</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-muted text-lg mt-5">
              Built from the ground up for university students who want safe,
              affordable, and social commuting.
            </p>
          </FadeIn>
        </div>

        {/* Feature grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.1}>
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className={`group relative p-7 rounded-2xl bg-white border ${feature.border} hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 hover:-translate-y-1`}>
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-5`}
                >
                  <feature.icon className={feature.color} size={22} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
