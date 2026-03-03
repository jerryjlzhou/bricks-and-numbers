"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import BarChartComponent from "@/components/charts/BarChartComponent";
import { financialScenarios } from "@/data/developer";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, Home, CheckCircle } from "lucide-react";

export default function FinancialsPage() {
  const { showToast } = useApp();

  const comparisonData = financialScenarios.map((s) => ({
    name: s.name,
    cost: s.totalCost,
    revenue: s.revenue,
    profit: s.profit,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Financial Scenarios</h1>
        <p className="text-gray-500 text-sm mt-1">Compare development scenarios side by side</p>
      </div>

      {/* Scenario Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {financialScenarios.map((s, i) => (
          <Card key={s.name} className={i === 1 ? "ring-2 ring-maroon relative" : ""}>
            {i === 1 && (
              <div className="absolute -top-3 left-4">
                <Badge variant="danger" className="bg-maroon text-white">RECOMMENDED</Badge>
              </div>
            )}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-navy" />
                <h3 className="text-lg font-bold text-navy">{s.name}</h3>
              </div>
              <Badge variant="info">{s.dwellings} dwellings</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Total Cost</p>
                <p className="text-lg font-bold text-navy">{formatCurrency(s.totalCost)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Revenue</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(s.revenue)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Profit</p>
                <p className="text-lg font-bold text-green-700">{formatCurrency(s.profit)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">ROI</p>
                <p className="text-lg font-bold text-maroon">{s.roi}%</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-gray-500">Timeline: {s.timeline}</span>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="font-medium">{s.roi}% ROI</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Comparison Chart */}
      <Card>
        <CardTitle>Scenario Comparison</CardTitle>
        <BarChartComponent
          data={comparisonData}
          xKey="name"
          bars={[
            { dataKey: "cost", color: "#8B1A1A", name: "Total Cost" },
            { dataKey: "revenue", color: "#1B2A4A", name: "Revenue" },
            { dataKey: "profit", color: "#16a34a", name: "Profit" },
          ]}
          height={350}
        />
      </Card>

      {/* Summary */}
      <Card>
        <CardTitle>Recommendation</CardTitle>
        <div className="flex items-start gap-3 mt-2">
          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-gray-700">
              Based on the analysis, the <strong>4 Townhouses</strong> scenario offers the best risk-adjusted returns
              with a projected ROI of <strong>22%</strong> over 18 months. The higher initial investment of{" "}
              <strong>$1.2M</strong> is offset by significantly better revenue potential of <strong>$2.4M</strong>.
            </p>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <Button onClick={() => showToast("Financial report downloaded")}>Download Analysis</Button>
          <Button variant="outline" onClick={() => showToast("Analysis shared")}>Share</Button>
        </div>
      </Card>
    </div>
  );
}
