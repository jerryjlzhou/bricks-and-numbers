"use client";

import { Home, Users, FileText, Wallet } from "lucide-react";
import { images } from "@/data/images";

const features = [
  { icon: <Home className="h-6 w-6" />, title: "Know Your Property's Worth", description: "AI-powered valuation based on development potential, not just comparables" },
  { icon: <Users className="h-6 w-6" />, title: "Connect With Developers", description: "Receive verified offers from pre-screened developers" },
  { icon: <FileText className="h-6 w-6" />, title: "DA Pathway Planning", description: "Step-by-step guidance to increase your property value through DA approval" },
  { icon: <Wallet className="h-6 w-6" />, title: "Secure Transactions", description: "Escrow-protected payments and transparent JV agreements" },
];

export default function LandownersSection() {
  return (
    <section id="landowners" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <img
              src={images.luxuryHome1}
              alt="Modern luxury home"
              className="rounded-2xl shadow-2xl w-full h-[480px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-5 border">
              <p className="text-sm text-gray-500">Potential Uplift</p>
              <p className="text-3xl font-bold text-green-600">+25%</p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="text-sm font-semibold text-maroon uppercase tracking-wider">For Landowners</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-2 mb-4 tracking-tight">
              Unlock Your Property&apos;s Hidden Value
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Discover what your land is really worth and explore options to maximize its development potential.
            </p>
            <div className="space-y-4">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-maroon/20 hover:shadow-sm transition-all">
                  <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center text-maroon shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy">{f.title}</h4>
                    <p className="text-sm text-gray-600 mt-0.5">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
