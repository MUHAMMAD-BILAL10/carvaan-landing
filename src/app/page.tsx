"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Stats } from "@/components/sections/stats";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FeatureDetails } from "@/components/sections/feature-details";
import { Screenshots } from "@/components/sections/screenshots";
import { FAQ } from "@/components/sections/faq";
import { Waitlist } from "@/components/sections/waitlist";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Stats />
        <FeatureDetails />
        <HowItWorks />
        <Screenshots />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
