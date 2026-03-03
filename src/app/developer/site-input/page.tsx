"use client";

import { useRouter } from "next/navigation";
import Card, { CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { images } from "@/data/images";
import { MapPin } from "lucide-react";

export default function SiteInputPage() {
  const router = useRouter();
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy">Site Input</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardTitle>Property Details</CardTitle>
          <div className="space-y-4 mt-4">
            <Input label="Property Address" defaultValue="42 Wallaby Way, Sydney NSW 2000" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Lot Size (m²)" defaultValue="650" type="number" />
              <Input label="Frontage (m)" defaultValue="18.5" type="number" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Depth (m)" defaultValue="35.1" type="number" />
              <Input label="Current Zoning" defaultValue="R3 Medium Density" />
            </div>
            <Input label="Existing Structures" defaultValue="Single storey dwelling, detached garage" />
            <div className="flex gap-3 mt-4">
              <Button onClick={() => { showToast("Site details saved"); router.push("/developer/constraints"); }}>
                Save &amp; Continue
              </Button>
              <Button variant="outline" onClick={() => showToast("Details saved")}>Save Draft</Button>
            </div>
          </div>
        </Card>
        <Card>
          <CardTitle>Site Location</CardTitle>
          <img src={images.suburban1} alt="Satellite view" className="h-80 w-full object-cover rounded-lg mt-4" />
          <div className="mt-4 p-3 bg-gray-50 rounded-lg flex items-center gap-2">
            <MapPin className="h-4 w-4 text-maroon" />
            <span className="text-sm text-gray-600">42 Wallaby Way, Sydney NSW 2000</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
