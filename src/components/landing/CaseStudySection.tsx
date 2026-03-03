"use client";

import Badge from "../ui/Badge";
import { images } from "@/data/images";

const studies = [
  {
    title: "Suburban Townhouse Development",
    location: "Chatswood, NSW",
    type: "4 Townhouses",
    investment: "$1.2M",
    returns: "$2.4M",
    roi: "22%",
    timeline: "18 months",
    badge: "Developer",
    image: images.apartment1,
  },
  {
    title: "Land Value Uplift via DA",
    location: "Parramatta, NSW",
    type: "DA Approval",
    investment: "$24K (DA costs)",
    returns: "$350K value increase",
    roi: "1,458%",
    timeline: "6 months",
    badge: "Landowner",
    image: images.luxuryHome3,
  },
];

export default function CaseStudySection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 tracking-tight">Case Studies</h2>
          <p className="text-gray-600 text-lg">Real results from our platform users</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {studies.map((s) => (
            <div key={s.title} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-52">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Badge variant={s.badge === "Developer" ? "info" : "success"} className="mb-1">
                    {s.badge}
                  </Badge>
                  <h3 className="text-xl font-bold text-white">{s.title}</h3>
                  <p className="text-white/70 text-sm">{s.location} &middot; {s.type}</p>
                </div>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Investment</p>
                  <p className="text-lg font-bold text-navy">{s.investment}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Returns</p>
                  <p className="text-lg font-bold text-green-600">{s.returns}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">ROI</p>
                  <p className="text-lg font-bold text-maroon">{s.roi}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Timeline</p>
                  <p className="text-lg font-bold text-navy">{s.timeline}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
