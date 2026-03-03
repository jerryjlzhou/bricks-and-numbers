"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { images } from "@/data/images";

export default function GetStartedPage() {
  const router = useRouter();
  const { setUserType, setUserName } = useApp();

  const handleSelect = (type: "developer" | "landowner") => {
    setUserType(type);
    setUserName(type === "developer" ? "Ryan Developer" : "Sarah Landowner");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="mb-10"><Logo /></div>
      <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3 text-center tracking-tight">How will you use Bricks &amp; Numbers?</h1>
      <p className="text-gray-500 mb-10 text-center">Select your role to get a personalized experience</p>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
        {/* Developer */}
        <button
          onClick={() => handleSelect("developer")}
          className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer"
        >
          <div className="h-48 overflow-hidden">
            <img src={images.construction1} alt="Construction" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 h-48 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-navy mb-2">I&apos;m a Developer</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Analyze sites, compare scenarios, assess risks, and generate feasibility reports.
            </p>
            <div className="flex items-center text-maroon font-semibold text-sm gap-1 group-hover:gap-2 transition-all">
              Continue as Developer <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </button>
        {/* Landowner */}
        <button
          onClick={() => handleSelect("landowner")}
          className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer"
        >
          <div className="h-48 overflow-hidden">
            <img src={images.luxuryHome2} alt="Modern home" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 h-48 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-navy mb-2">I&apos;m a Landowner</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Discover your property&apos;s development potential, receive offers, and explore JV opportunities.
            </p>
            <div className="flex items-center text-maroon font-semibold text-sm gap-1 group-hover:gap-2 transition-all">
              Continue as Landowner <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
