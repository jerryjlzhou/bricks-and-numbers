"use client";

import { images } from "@/data/images";

const team = [
  { name: "UNSW Capstone Team", role: "Development", initials: "CT" },
  { name: "Industry Mentors", role: "Advisory", initials: "IM" },
  { name: "Property Experts", role: "Domain Knowledge", initials: "PE" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-maroon uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-2 mb-4 tracking-tight">
              Built by UNSW Students, Backed by Industry
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Bricks &amp; Numbers was born from a UNSW Computer Science Capstone project,
              combining cutting-edge AI with deep property industry knowledge.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our mission is to democratize property development feasibility analysis,
              making it accessible to everyone — from first-time developers to experienced landowners.
            </p>
            <div className="flex gap-6">
              {team.map((t) => (
                <div key={t.name} className="text-center">
                  <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                    {t.initials}
                  </div>
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={images.office1}
              alt="Team collaboration"
              className="rounded-2xl shadow-2xl w-full h-[420px] object-cover"
            />
            <div className="absolute -top-4 -right-4 bg-navy text-white rounded-xl p-4 shadow-lg">
              <p className="text-2xl font-bold">UNSW</p>
              <p className="text-xs text-gray-400">Capstone 2025</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
