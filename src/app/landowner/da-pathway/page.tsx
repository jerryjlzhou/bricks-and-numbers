"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { daSteps, verifiedExperts } from "@/data/landowner";
import { useApp } from "@/context/AppContext";
import { Check, Clock, Circle, Star, DollarSign } from "lucide-react";

const statusIcon = {
  complete: <Check className="h-5 w-5 text-white" />,
  current: <Clock className="h-5 w-5 text-white" />,
  upcoming: <Circle className="h-5 w-5 text-gray-400" />,
};

const statusBg = {
  complete: "bg-green-600",
  current: "bg-maroon",
  upcoming: "bg-gray-200",
};

export default function DAPathwayPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">DA Pathway Planner</h1>
        <p className="text-gray-500 text-sm mt-1">Step-by-step guide to obtaining Development Approval</p>
      </div>

      {/* Progress */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <CardTitle>Your Progress</CardTitle>
          <Badge variant="warning">Step 2 of 4</Badge>
        </div>
        <ProgressBar value={37.5} className="mb-2" />
        <p className="text-xs text-gray-500">37.5% complete</p>
      </Card>

      {/* Timeline */}
      <div className="space-y-4">
        {daSteps.map((step, i) => (
          <Card key={step.step} className={step.status === "current" ? "ring-2 ring-maroon/30" : ""}>
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusBg[step.status]}`}>
                  {statusIcon[step.status]}
                </div>
                {i < daSteps.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-2" />}
              </div>
              <div className="flex-1 pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-navy">Step {step.step}: {step.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  </div>
                  <Badge variant={
                    step.status === "complete" ? "success" :
                    step.status === "current" ? "warning" : "default"
                  }>
                    {step.status === "complete" ? "Complete" : step.status === "current" ? "In Progress" : "Upcoming"}
                  </Badge>
                </div>
                {step.cost && (
                  <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                    <DollarSign className="h-4 w-4" />
                    Estimated cost: ${step.cost.toLocaleString()}
                  </div>
                )}
                {step.status === "current" && (
                  <Button size="sm" className="mt-3" onClick={() => showToast("Action initiated")}>
                    Take Action
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Costs Breakdown */}
      <Card>
        <CardTitle>Estimated DA Costs</CardTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-navy">$500</p>
            <p className="text-xs text-gray-500">Pre-DA Meeting</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-navy">$15,000</p>
            <p className="text-xs text-gray-500">DA Documents</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-navy">$8,500</p>
            <p className="text-xs text-gray-500">Council Fees</p>
          </div>
          <div className="bg-maroon/5 rounded-lg p-4 text-center border border-maroon/20">
            <p className="text-xl font-bold text-maroon">$24,000</p>
            <p className="text-xs text-gray-500">Total Estimated</p>
          </div>
        </div>
      </Card>

      {/* Verified Experts */}
      <Card>
        <CardTitle>Verified Experts</CardTitle>
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          {verifiedExperts.map((expert) => (
            <div key={expert.name} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-navy">{expert.name}</h4>
              <p className="text-sm text-gray-500">{expert.role}</p>
              <div className="flex items-center gap-1 mt-2">
                <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium">{expert.rating}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">From {expert.fee}</p>
              <Button size="sm" variant="outline" className="w-full mt-3" onClick={() => showToast(`Contacted ${expert.name}`)}>
                Contact
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
