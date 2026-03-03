"use client";

import { Clock, DollarSign, AlertTriangle } from "lucide-react";

const problems = [
  {
    icon: <Clock className="h-7 w-7" />,
    title: "Weeks of Manual Research",
    description: "Traditional feasibility studies take 2-4 weeks and cost $5,000-$15,000 per site.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: <DollarSign className="h-7 w-7" />,
    title: "Costly Mistakes",
    description: "67% of first-time developers exceed budgets due to missed constraints and poor analysis.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: <AlertTriangle className="h-7 w-7" />,
    title: "Information Silos",
    description: "Critical data scattered across 15+ government databases, making comprehensive analysis nearly impossible.",
    color: "bg-orange-50 text-orange-600",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 tracking-tight">The Problem</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Property development feasibility analysis is broken.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p) => (
            <div key={p.title} className="bg-white rounded-2xl border border-gray-100 p-8 text-center hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 ${p.color}`}>
                {p.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy mb-3">{p.title}</h3>
              <p className="text-gray-500 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
