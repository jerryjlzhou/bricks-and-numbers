"use client";

import { MapPin, Cpu, BarChart3, FileCheck } from "lucide-react";

const steps = [
  { icon: <MapPin className="h-7 w-7" />, step: "01", title: "Enter Address", description: "Simply type in any property address across Australia" },
  { icon: <Cpu className="h-7 w-7" />, step: "02", title: "AI Analysis", description: "Our AI analyzes zoning, constraints, and financial viability in seconds" },
  { icon: <BarChart3 className="h-7 w-7" />, step: "03", title: "Review Results", description: "Get a comprehensive dashboard with scenarios, risks, and returns" },
  { icon: <FileCheck className="h-7 w-7" />, step: "04", title: "Take Action", description: "Download reports, connect with experts, or start your DA" },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 tracking-tight">How It Works</h2>
          <p className="text-gray-500 text-lg">From address to actionable insights in under 60 seconds</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.step} className="relative text-center group">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gray-200" />
              )}
              <div className="relative z-10 w-16 h-16 mx-auto mb-5 bg-navy rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <span className="text-xs font-bold text-maroon tracking-[0.2em]">STEP {s.step}</span>
              <h3 className="text-lg font-semibold text-navy mt-1 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
