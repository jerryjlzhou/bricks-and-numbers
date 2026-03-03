"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";
import { FileText, Download, Share2, Lock, Check } from "lucide-react";

const plans = [
  { name: "Basic", price: "Free", features: ["Site overview", "Zoning check", "Basic constraints"], current: false },
  { name: "Professional", price: "$99/report", features: ["Full feasibility", "Financial modelling", "Risk assessment", "PDF export"], current: true },
  { name: "Enterprise", price: "$299/mo", features: ["Unlimited reports", "API access", "Priority support", "Custom branding", "Team collaboration"], current: false },
];

export default function ReportsPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Reports</h1>
        <p className="text-gray-500 text-sm mt-1">Generate and manage your feasibility reports</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Report Preview */}
        <Card className="lg:col-span-2">
          <CardTitle>Feasibility Report Preview</CardTitle>
          <div className="mt-4 bg-gray-50 border border-gray-200 rounded-lg p-8 min-h-[500px]">
            <div className="max-w-lg mx-auto">
              <div className="text-center border-b pb-6 mb-6">
                <p className="text-xs tracking-[0.3em] text-gray-400 uppercase">Bricks &amp; Numbers</p>
                <h2 className="text-2xl font-bold text-navy mt-2">Property Feasibility Report</h2>
                <p className="text-gray-500 mt-1">42 Wallaby Way, Sydney NSW 2000</p>
                <p className="text-xs text-gray-400 mt-2">Generated: March 3, 2025</p>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-navy mb-2">Executive Summary</h3>
                  <p className="text-gray-600">The subject site at 42 Wallaby Way presents a strong development opportunity for medium-density residential development. The 650m² R3-zoned lot supports up to 4 townhouse dwellings with an estimated residual land value of $1.75M and projected ROI of 22%.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-navy mb-2">Key Findings</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-600" /> R3 Medium Density - compliant</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-600" /> No heritage constraints</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-600" /> Low flood and bushfire risk</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-600" /> Strong rental demand in area</li>
                  </ul>
                </div>
                <div className="bg-navy/5 rounded-lg p-4">
                  <p className="text-xs text-gray-400 text-center">... Full report continues for 12 pages ...</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={() => showToast("Report downloaded as PDF")}>
              <Download className="h-4 w-4" /> Download PDF
            </Button>
            <Button variant="outline" onClick={() => showToast("Share link copied!")}>
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
        </Card>

        {/* Plans Sidebar */}
        <div className="space-y-4">
          <CardTitle>Subscription Plans</CardTitle>
          {plans.map((plan) => (
            <Card key={plan.name} className={plan.current ? "ring-2 ring-maroon" : ""}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{plan.name}</h3>
                {plan.current && <Badge variant="danger" className="bg-maroon text-white">Current</Badge>}
              </div>
              <p className="text-xl font-bold text-navy mb-3">{plan.price}</p>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="text-xs text-gray-600 flex items-center gap-2">
                    <Check className="h-3 w-3 text-green-600" /> {f}
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  onClick={() => showToast(`${plan.name} plan selected`)}
                >
                  {plan.name === "Basic" ? "Downgrade" : "Upgrade"}
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
