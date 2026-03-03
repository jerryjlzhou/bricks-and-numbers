"use client";

import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { developmentOptions } from "@/data/landowner";
import { DollarSign, FileText, Handshake, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="h-8 w-8" />,
  FileText: <FileText className="h-8 w-8" />,
  Handshake: <Handshake className="h-8 w-8" />,
};

export default function DevelopmentOptionsPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Development Options</h1>
        <p className="text-gray-500 text-sm mt-1">Explore the best path to maximize your property&apos;s value</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {developmentOptions.map((opt) => (
          <Card key={opt.id} className="flex flex-col">
            <div className="w-14 h-14 bg-navy/10 rounded-xl flex items-center justify-center text-navy mb-4">
              {iconMap[opt.icon]}
            </div>
            <h3 className="text-lg font-bold text-navy mb-2">{opt.title}</h3>
            <p className="text-sm text-gray-600 mb-4 flex-1">{opt.description}</p>
            <div className="space-y-2 text-sm border-t pt-4">
              <div className="flex justify-between"><span className="text-gray-500">Est. Return</span><span className="font-bold text-green-600">${(opt.estimatedReturn / 1e6).toFixed(2)}M</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Timeline</span><span className="font-medium">{opt.timeline}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Risk</span><Badge variant={opt.risk === "Low" ? "success" : "warning"}>{opt.risk}</Badge></div>
              <div className="flex justify-between"><span className="text-gray-500">Effort</span><span className="font-medium">{opt.effort}</span></div>
            </div>
            <Button
              className="w-full mt-4"
              onClick={() => router.push(
                opt.id === "sell" ? "/landowner/offers" :
                opt.id === "sell-da" ? "/landowner/da-pathway" :
                "/landowner/jv-agreement"
              )}
            >
              Explore <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
