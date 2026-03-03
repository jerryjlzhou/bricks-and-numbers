"use client";

import MarketingNav from "@/components/layout/MarketingNav";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import DevelopersSection from "@/components/landing/DevelopersSection";
import LandownersSection from "@/components/landing/LandownersSection";
import FinancialIntelligenceSection from "@/components/landing/FinancialIntelligenceSection";
import CaseStudySection from "@/components/landing/CaseStudySection";
import AboutSection from "@/components/landing/AboutSection";
import ContactSection from "@/components/landing/ContactSection";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { images } from "@/data/images";

export default function Home() {
  return (
    <>
      <MarketingNav />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <DevelopersSection />
      <LandownersSection />
      <FinancialIntelligenceSection />
      <CaseStudySection />
      {/* CTA */}
      <section className="relative py-28 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.architecture2})` }} />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Ready to Get Started?</h2>
          <p className="text-lg text-white/80 mb-8">
            Join hundreds of developers and landowners making smarter property decisions.
          </p>
          <Link href="/get-started">
            <Button size="lg" className="bg-white text-navy hover:bg-gray-100 text-lg px-10 shadow-xl">
              Start Your Free Analysis
            </Button>
          </Link>
        </div>
      </section>
      <AboutSection />
      <ContactSection />
      <Footer />
    </>
  );
}
