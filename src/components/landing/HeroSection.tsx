"use client";

import Link from "next/link";
import Button from "../ui/Button";
import { images } from "@/data/images";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${images.aerial1})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/75 to-navy/90" />
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur text-sm text-white/80 mb-6 border border-white/10">
          UNSW Capstone 2025 &mdash; AI-Powered Property Intelligence
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          Smarter Property
          <br />
          <span className="bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">Development Decisions</span>
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Instant feasibility analysis powered by AI. Site assessment, financial modelling,
          and risk analysis — all in one platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/get-started">
            <Button size="lg" className="text-lg px-10 shadow-lg shadow-maroon/25">
              Get Started Free
            </Button>
          </Link>
          <a href="#how-it-works" onClick={(e) => { e.preventDefault(); document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth" }); }}>
            <Button variant="outline" size="lg" className="text-lg px-10 border-white/30 text-white hover:bg-white hover:text-navy backdrop-blur">
              See How It Works
            </Button>
          </a>
        </div>
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto">
          {[
            { val: "500+", label: "Sites Analyzed" },
            { val: "$2.1B", label: "Projects Valued" },
            { val: "98%", label: "Accuracy Rate" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 backdrop-blur rounded-xl py-4 border border-white/10">
              <p className="text-3xl font-bold text-white">{s.val}</p>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
