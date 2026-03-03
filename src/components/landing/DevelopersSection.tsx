"use client";

import { TrendingUp, ShieldCheck, BarChart3, FileText } from "lucide-react";
import Card from "../ui/Card";
import { images } from "@/data/images";

const features = [
  { icon: <TrendingUp className="h-5 w-5 text-maroon" />, title: "Financial Modelling", description: "Compare duplex, townhouse, and apartment scenarios with real cost data" },
  { icon: <ShieldCheck className="h-5 w-5 text-maroon" />, title: "Risk & Compliance", description: "Instant zoning checks, heritage overlays, flood maps, and bushfire assessments" },
  { icon: <BarChart3 className="h-5 w-5 text-maroon" />, title: "ROI Analysis", description: "Projected returns, residual land values, and break-even timelines" },
  { icon: <FileText className="h-5 w-5 text-maroon" />, title: "Professional Reports", description: "Generate bank-ready feasibility reports with one click" },
];

export default function DevelopersSection() {
  return (
    <section id="developers" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-maroon uppercase tracking-wider">For Developers</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-2 mb-4 tracking-tight">
              Data-Driven Development Decisions
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Stop guessing. Get instant feasibility analysis with AI-powered site assessment,
              financial modelling, and compliance checking.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors">
                  <div className="mt-0.5">{f.icon}</div>
                  <div>
                    <h4 className="font-semibold text-navy text-sm">{f.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={images.construction1}
              alt="Construction site"
              className="rounded-2xl shadow-2xl w-full h-[480px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-5 border">
              <p className="text-3xl font-bold text-navy">22%</p>
              <p className="text-sm text-gray-500">Average ROI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
