"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import { MapPin, Search } from "lucide-react";
import { images } from "@/data/images";

const suggestions = [
  "42 Wallaby Way, Sydney NSW 2000",
  "15 Ocean Drive, Bondi NSW 2026",
  "88 Park Road, Chatswood NSW 2067",
  "7 Harbour St, Manly NSW 2095",
];

export default function AddressInputPage() {
  const router = useRouter();
  const { setAddress } = useApp();
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleAnalyze = () => {
    if (!query) setAddress(suggestions[0]);
    router.push("/analyzing");
  };

  const handleSelect = (addr: string) => {
    setQuery(addr);
    setAddress(addr);
    setShowSuggestions(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="mb-10"><Logo /></div>
      <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3 text-center">Enter a Property Address</h1>
      <p className="text-gray-600 mb-8 text-center">Type any Australian address to begin your feasibility analysis</p>
      <div className="w-full max-w-2xl">
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="e.g. 42 Wallaby Way, Sydney NSW 2000"
            className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
              {suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()) || !query).map((s) => (
                <button
                  key={s}
                  onClick={() => handleSelect(s)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm flex items-center gap-3 cursor-pointer"
                >
                  <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button size="lg" className="w-full mt-4 text-lg" onClick={handleAnalyze}>
          ANALYZE SITE
        </Button>
        {/* Map area */}
        <div className="mt-8 relative rounded-xl h-64 overflow-hidden">
          <img src={images.aerial2} alt="Aerial map view" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy/20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-maroon rounded-full border-3 border-white shadow-lg flex items-center justify-center">
              <MapPin className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
