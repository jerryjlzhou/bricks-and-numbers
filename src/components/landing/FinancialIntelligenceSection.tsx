"use client";

import { Zap, Target, TrendingUp } from "lucide-react";
import { images } from "@/data/images";

const features = [
  { icon: <Zap className="h-6 w-6 text-amber-400" />, title: "Instant Analysis", stat: "< 60s", description: "Complete feasibility report generated in under a minute" },
  { icon: <Target className="h-6 w-6 text-green-400" />, title: "98% Accurate", stat: "98%", description: "AI trained on thousands of successful developments" },
  { icon: <TrendingUp className="h-6 w-6 text-blue-400" />, title: "Market Data", stat: "Live", description: "Real-time market data integrated into every analysis" },
];

export default function FinancialIntelligenceSection() {
  return (
    <section className="relative py-24 text-white overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.construction3})` }} />
      <div className="absolute inset-0 bg-navy/90" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Financial Intelligence, Instantly</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our AI engine combines planning data, market trends, and construction costs to deliver accurate feasibility analysis.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors">
              <div className="flex justify-center mb-4">{f.icon}</div>
              <p className="text-4xl font-bold mb-2">{f.stat}</p>
              <h4 className="text-lg font-semibold mb-2">{f.title}</h4>
              <p className="text-gray-400 text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
