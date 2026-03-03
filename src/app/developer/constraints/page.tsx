"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import StepIndicator from "@/components/ui/StepIndicator";
import Button from "@/components/ui/Button";
import { riskCards, complianceSteps } from "@/data/developer";
import { useApp } from "@/context/AppContext";
import { ShieldCheck, AlertTriangle, CheckCircle } from "lucide-react";

const levelConfig = {
  low: { variant: "success" as const, icon: <CheckCircle className="h-5 w-5 text-green-600" /> },
  medium: { variant: "warning" as const, icon: <AlertTriangle className="h-5 w-5 text-amber-500" /> },
  high: { variant: "danger" as const, icon: <ShieldCheck className="h-5 w-5 text-red-600" /> },
};

export default function ConstraintsPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Risk &amp; Compliance</h1>
        <p className="text-gray-500 text-sm mt-1">Comprehensive site constraint analysis</p>
      </div>

      {/* Risk Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {riskCards.map((card) => {
          const config = levelConfig[card.level];
          return (
            <Card key={card.title}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {config.icon}
                  <h3 className="font-semibold text-navy">{card.title}</h3>
                </div>
                <Badge variant={config.variant}>{card.level.toUpperCase()}</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{card.description}</p>
              <ul className="space-y-1.5">
                {card.details.map((d) => (
                  <li key={d} className="text-xs text-gray-500 flex items-start gap-2">
                    <span className="mt-1 w-1 h-1 bg-gray-400 rounded-full shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      {/* Compliance Pathway */}
      <Card>
        <CardTitle>Compliance Pathway</CardTitle>
        <div className="mt-6 mb-4">
          <StepIndicator steps={complianceSteps} />
        </div>
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Current Status:</strong> Pre-DA consultation complete. Ready to submit DA documents.
            Estimated assessment period: 40-60 business days.
          </p>
        </div>
      </Card>

      {/* Additional Risks */}
      <Card>
        <CardTitle>Additional Risk Factors</CardTitle>
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-green-700">None</p>
            <p className="text-xs text-green-600 mt-1">Heritage Items</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-green-700">No</p>
            <p className="text-xs text-green-600 mt-1">Bushfire Prone</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-green-700">Low</p>
            <p className="text-xs text-green-600 mt-1">Flood Risk</p>
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button onClick={() => showToast("Constraint report downloaded")}>Download Report</Button>
        <Button variant="outline" onClick={() => showToast("Report shared via email")}>Share Report</Button>
      </div>
    </div>
  );
}
