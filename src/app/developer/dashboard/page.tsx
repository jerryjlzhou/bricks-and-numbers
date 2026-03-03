"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import BarChartComponent from "@/components/charts/BarChartComponent";
import { dashboardMetrics, revenueData, siteOverview, costBreakdown } from "@/data/developer";
import DonutChartComponent from "@/components/charts/DonutChartComponent";
import { images } from "@/data/images";
import { TrendingUp, MapPin } from "lucide-react";

export default function DeveloperDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Site Dashboard</h1>
        <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
          <MapPin className="h-4 w-4" /> {siteOverview.address}
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardMetrics.map((m) => (
          <Card key={m.label}>
            <p className="text-sm text-gray-500 mb-1">{m.label}</p>
            <p className="text-2xl font-bold text-navy">{m.value}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" /> {m.change}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Site Map */}
        <Card className="lg:col-span-1">
          <CardTitle>Site Overview</CardTitle>
          <img src={images.aerial2} alt="Aerial site view" className="h-48 w-full object-cover rounded-lg mb-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Zoning</span><Badge variant="info">{siteOverview.zoning}</Badge></div>
            <div className="flex justify-between"><span className="text-gray-500">Lot Size</span><span className="font-medium">{siteOverview.lotSize}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Frontage</span><span className="font-medium">{siteOverview.frontage}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">FSR</span><span className="font-medium">{siteOverview.fsr}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Height Limit</span><span className="font-medium">{siteOverview.heightLimit}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Heritage</span><Badge variant="success">None</Badge></div>
            <div className="flex justify-between"><span className="text-gray-500">Flood Risk</span><Badge variant="success">Low</Badge></div>
          </div>
        </Card>

        {/* Revenue vs Cost Chart */}
        <Card className="lg:col-span-2">
          <CardTitle>Revenue vs Cost Projection</CardTitle>
          <BarChartComponent
            data={revenueData}
            xKey="month"
            bars={[
              { dataKey: "revenue", color: "#16a34a", name: "Revenue" },
              { dataKey: "cost", color: "#8B1A1A", name: "Cost" },
            ]}
          />
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardTitle>Cost Breakdown</CardTitle>
          <DonutChartComponent data={costBreakdown} />
        </Card>

        {/* Key Constraints */}
        <Card>
          <CardTitle>Key Constraints</CardTitle>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Zoning Compliance</span>
              <Badge variant="success">Compliant</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Environmental</span>
              <Badge variant="success">Clear</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <span className="text-sm font-medium">Planning Controls</span>
              <Badge variant="warning">Review Needed</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <span className="text-sm font-medium">Market Risk</span>
              <Badge variant="warning">Moderate</Badge>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Overall Risk Assessment</span>
              <Badge variant="success">Low-Medium</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
