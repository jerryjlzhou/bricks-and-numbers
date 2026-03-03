"use client";

import { useApp } from "@/context/AppContext";
import { CheckCircle, X } from "lucide-react";

export default function Toast() {
  const { toast, showToast } = useApp();
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="flex items-center gap-3 bg-navy text-white px-5 py-3 rounded-lg shadow-lg">
        <CheckCircle className="h-5 w-5 text-green-400 shrink-0" />
        <span className="text-sm">{toast}</span>
        <button onClick={() => showToast("")} className="ml-2 hover:text-gray-300 cursor-pointer">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
