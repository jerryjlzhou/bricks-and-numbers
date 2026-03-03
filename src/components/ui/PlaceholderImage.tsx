"use client";

import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  label: string;
  className?: string;
  gradient?: string;
}

export default function PlaceholderImage({
  label,
  className,
  gradient = "from-navy to-maroon",
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "bg-gradient-to-br rounded-lg flex items-center justify-center text-white/80 text-sm font-medium",
        gradient,
        className
      )}
    >
      {label}
    </div>
  );
}
