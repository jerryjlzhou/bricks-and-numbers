"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import Logo from "@/components/layout/Logo";
import Spinner from "@/components/ui/Spinner";

const steps = [
  "Fetching property data...",
  "Analyzing zoning & planning controls...",
  "Checking environmental constraints...",
  "Running financial modelling...",
  "Generating feasibility report...",
];

export default function AnalyzingPage() {
  const router = useRouter();
  const { userType, address } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 600);

    const timeout = setTimeout(() => {
      const target = userType === "landowner" ? "/landowner/dashboard" : "/developer/dashboard";
      router.push(target);
    }, 3500);

    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [router, userType]);

  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center px-6">
      <div className="mb-12"><Logo dark /></div>
      <Spinner size="lg" className="border-white/30 border-t-white mb-8" />
      <h2 className="text-2xl font-bold text-white mb-2">Analyzing Site</h2>
      <p className="text-gray-400 mb-8 text-sm">{address}</p>
      <div className="w-full max-w-md space-y-3">
        {steps.map((step, i) => (
          <div
            key={step}
            className={`flex items-center gap-3 transition-all duration-300 ${
              i <= currentStep ? "opacity-100" : "opacity-30"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${
              i < currentStep ? "bg-green-400" : i === currentStep ? "bg-white animate-pulse" : "bg-gray-600"
            }`} />
            <span className={`text-sm ${i <= currentStep ? "text-white" : "text-gray-600"}`}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
