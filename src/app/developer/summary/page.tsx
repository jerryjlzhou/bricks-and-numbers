"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";
import { FileText, Users, Calendar, PhoneCall, ArrowRight } from "lucide-react";

const nextSteps = [
  {
    icon: <FileText className="h-6 w-6" />,
    title: "Download Full Report",
    description: "Get a comprehensive PDF feasibility report ready for bank submissions",
    action: "Download PDF",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Connect with Experts",
    description: "Speak with verified town planners, architects, and surveyors",
    action: "Browse Experts",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Schedule Site Visit",
    description: "Book a professional site inspection with our partner network",
    action: "Book Now",
  },
  {
    icon: <PhoneCall className="h-6 w-6" />,
    title: "Expert Consultation",
    description: "Get 30 minutes of free advice from a property development expert",
    action: "Book Call",
  },
];

export default function SummaryPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Next Steps</h1>
        <p className="text-gray-500 text-sm mt-1">Take action on your feasibility analysis</p>
      </div>

      {/* Summary Banner */}
      <Card className="bg-gradient-to-r from-navy to-[#2a3f6a] text-white border-none">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Analysis Complete</h2>
            <p className="text-gray-300 mt-1">42 Wallaby Way, Sydney NSW 2000</p>
            <div className="flex gap-6 mt-4">
              <div>
                <p className="text-2xl font-bold">$1.75M</p>
                <p className="text-xs text-gray-400">Residual Value</p>
              </div>
              <div>
                <p className="text-2xl font-bold">22%</p>
                <p className="text-xs text-gray-400">Projected ROI</p>
              </div>
              <div>
                <p className="text-2xl font-bold">4</p>
                <p className="text-xs text-gray-400">Dwellings</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Action Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {nextSteps.map((step) => (
          <Card key={step.title} hover onClick={() => showToast(`${step.action} - Coming soon!`)}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-navy/10 rounded-xl flex items-center justify-center text-navy shrink-0">
                {step.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                <div className="flex items-center gap-1 text-maroon font-semibold text-sm mt-3">
                  {step.action} <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Expert Consultation */}
      <Card className="bg-maroon/5 border-maroon/20">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-maroon/10 rounded-full flex items-center justify-center">
            <PhoneCall className="h-6 w-6 text-maroon" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-navy">Need Expert Guidance?</h3>
            <p className="text-sm text-gray-600 mt-1">
              Our property development experts are available for a free 30-minute consultation.
            </p>
          </div>
          <Button onClick={() => showToast("Consultation request sent!")}>Book Free Call</Button>
        </div>
      </Card>
    </div>
  );
}
