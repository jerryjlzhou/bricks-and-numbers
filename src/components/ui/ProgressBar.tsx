"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  color?: string;
}

export default function ProgressBar({ value, max = 100, className, color = "bg-maroon" }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className={cn("w-full bg-gray-200 rounded-full h-2.5", className)}>
      <div className={cn("h-2.5 rounded-full transition-all duration-500", color)} style={{ width: `${pct}%` }} />
    </div>
  );
}
