"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { propertyOverview } from "@/data/landowner";
import { useApp } from "@/context/AppContext";
import { images } from "@/data/images";
import { MapPin } from "lucide-react";

export default function PropertyInfoPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy">Property Information</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardTitle>Property Details</CardTitle>
          <div className="space-y-3 mt-4 text-sm">
            <div className="flex justify-between py-2 border-b"><span className="text-gray-500">Address</span><span className="font-medium">{propertyOverview.address}</span></div>
            <div className="flex justify-between py-2 border-b"><span className="text-gray-500">Lot Size</span><span className="font-medium">{propertyOverview.lotSize}</span></div>
            <div className="flex justify-between py-2 border-b"><span className="text-gray-500">Zoning</span><Badge variant="info">{propertyOverview.zoning}</Badge></div>
            <div className="flex justify-between py-2 border-b"><span className="text-gray-500">Estimated Value</span><span className="font-bold text-green-600">${(propertyOverview.estimatedValue.low / 1e6).toFixed(2)}M - ${(propertyOverview.estimatedValue.high / 1e6).toFixed(2)}M</span></div>
            <div className="flex justify-between py-2 border-b"><span className="text-gray-500">Risk Level</span><Badge variant="success">{propertyOverview.riskLevel}</Badge></div>
            <div className="flex justify-between py-2"><span className="text-gray-500">Development Potential</span><Badge variant="success">{propertyOverview.developmentPotential}</Badge></div>
          </div>
          <Button className="mt-4 w-full" onClick={() => showToast("Property report downloaded")}>Download Property Report</Button>
        </Card>
        <Card>
          <CardTitle>Location</CardTitle>
          <img src={images.luxuryHome4} alt="Property view" className="h-72 w-full object-cover rounded-lg mt-4" />
          <div className="mt-4 p-3 bg-gray-50 rounded-lg flex items-center gap-2">
            <MapPin className="h-4 w-4 text-maroon" />
            <span className="text-sm text-gray-600">{propertyOverview.address}</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
