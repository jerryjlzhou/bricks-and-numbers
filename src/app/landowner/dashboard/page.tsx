"use client";

import { useRouter } from "next/navigation";
import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { landownerDashboardMetrics, developmentOptions, propertyOverview } from "@/data/landowner";
import { Home, Building, Shield, Users, DollarSign, FileText, Handshake, ArrowRight, MapPin } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="h-6 w-6" />,
  Building: <Building className="h-6 w-6" />,
  Shield: <Shield className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
  DollarSign: <DollarSign className="h-6 w-6" />,
  FileText: <FileText className="h-6 w-6" />,
  Handshake: <Handshake className="h-6 w-6" />,
};

export default function LandownerDashboard() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Property Dashboard</h1>
        <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
          <MapPin className="h-4 w-4" /> {propertyOverview.address}
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {landownerDashboardMetrics.map((m) => (
          <Card key={m.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{m.label}</p>
                <p className="text-xl font-bold text-navy">{m.value}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                {iconMap[m.icon]}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Development Options */}
      <div>
        <h2 className="text-lg font-bold text-navy mb-4">Your Development Options</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {developmentOptions.map((opt) => (
            <Card key={opt.id} hover onClick={() => router.push(
              opt.id === "sell" ? "/landowner/offers" :
              opt.id === "sell-da" ? "/landowner/da-pathway" :
              "/landowner/jv-agreement"
            )}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-navy/10 rounded-lg flex items-center justify-center text-navy">
                  {iconMap[opt.icon]}
                </div>
                <h3 className="font-semibold text-navy">{opt.title}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">{opt.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Est. Return</span>
                  <span className="font-bold text-green-600">${(opt.estimatedReturn / 1000000).toFixed(2)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Timeline</span>
                  <span className="font-medium">{opt.timeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Risk</span>
                  <Badge variant={opt.risk === "Low" ? "success" : "warning"}>{opt.risk}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-1 text-maroon font-semibold text-sm mt-4">
                Explore <ArrowRight className="h-4 w-4" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Developer Interest */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Developer Interest</CardTitle>
            <p className="text-sm text-gray-500">5 developers have expressed interest in your property</p>
          </div>
          <Button onClick={() => router.push("/landowner/offers")}>View All Offers</Button>
        </div>
      </Card>
    </div>
  );
}
