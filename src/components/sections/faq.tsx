"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "../animations";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Who can use Carvaan?",
    answer:
      "Carvaan is exclusively for verified university students. During sign-up, you'll verify your student ID through our automated verification flow to ensure a trusted community of riders.",
  },
  {
    question: "How does the smart matching work?",
    answer:
      "Our algorithm uses DBSCAN clustering to group riders based on pickup/drop-off proximity, timing flexibility, and personal preferences like music, temperature, and comfort level. You'll be matched with compatible riders heading in the same direction.",
  },
  {
    question: "Is it safe?",
    answer:
      "Safety is our top priority. Every user is ID-verified, rides are tracked in real-time with GPS, and you can share your trip status with trusted contacts. We also support gender-based ride preferences for added comfort.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Carvaan itself is free to use. You only pay your share of the ride fare, which is automatically split among group members. Most students save up to 60% compared to riding solo.",
  },
  {
    question: "When will the app be available?",
    answer:
      "We're currently in the final stages of development. Join our waitlist to be among the first to know when we launch and get early access to the app.",
  },
  {
    question: "Can I be a driver on Carvaan?",
    answer:
      "Yes! If you have a vehicle, you can register as a driver on the platform. Add your vehicle details, set your availability, and earn by giving rides to fellow students on your route.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setOpen(!open)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); } }}
      aria-expanded={open}
      className="w-full text-left p-6 rounded-2xl bg-white border border-border hover:border-accent/25 hover:shadow-sm transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-base">{question}</h3>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown size={18} className="text-muted" />
        </motion.div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-muted text-sm leading-relaxed mt-4 pr-8">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative py-28 md:py-36">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              FAQ
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 id="faq-heading" className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
              Got questions?
            </h2>
          </FadeIn>
        </div>

        {/* FAQ Items */}
        <StaggerContainer className="space-y-3" staggerDelay={0.08}>
          {faqs.map((faq) => (
            <StaggerItem key={faq.question}>
              <FAQItem question={faq.question} answer={faq.answer} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
