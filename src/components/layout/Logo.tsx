"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("flex flex-col", className)}>
      <span className={cn("text-lg font-bold tracking-[0.25em] leading-tight", dark ? "text-white" : "text-navy")}>
        BRICKS &amp; NUMBERS
      </span>
      <span className={cn("text-[10px] tracking-[0.3em]", dark ? "text-gray-400" : "text-maroon")}>
        PLAN. DEVELOP. PROFIT.
      </span>
    </Link>
  );
}
