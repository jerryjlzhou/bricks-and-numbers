"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  label: string;
  status: "complete" | "current" | "upcoming";
}

export default function StepIndicator({ steps }: { steps: Step[] }) {
  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all",
                step.status === "complete" && "bg-green-600 border-green-600 text-white",
                step.status === "current" && "bg-maroon border-maroon text-white",
                step.status === "upcoming" && "bg-white border-gray-300 text-gray-400"
              )}
            >
              {step.status === "complete" ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn(
              "text-xs mt-1.5 text-center max-w-[80px]",
              step.status === "upcoming" ? "text-gray-400" : "text-gray-700 font-medium"
            )}>
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={cn(
              "flex-1 h-0.5 mx-2 mt-[-18px]",
              step.status === "complete" ? "bg-green-600" : "bg-gray-300"
            )} />
          )}
        </div>
      ))}
    </div>
  );
}
