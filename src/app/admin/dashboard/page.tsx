"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import DonutChartComponent from "@/components/charts/DonutChartComponent";
import LineChartComponent from "@/components/charts/LineChartComponent";
import { adminStats, activeProjects, platformRevenue, growthData, notifications, adminActions } from "@/data/admin";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { Users, Building, DollarSign, FileText, TrendingUp, Bell, Settings, BarChart3 } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="h-6 w-6" />,
  Building: <Building className="h-6 w-6" />,
  DollarSign: <DollarSign className="h-6 w-6" />,
  FileText: <FileText className="h-6 w-6" />,
  Settings: <Settings className="h-6 w-6" />,
  BarChart3: <BarChart3 className="h-6 w-6" />,
};

const statusColors: Record<string, "success" | "warning" | "info" | "default"> = {
  "In Progress": "info",
  "DA Submitted": "warning",
  "Complete": "success",
  "Under Review": "default",
};

export default function AdminDashboard() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {adminStats.map((s) => (
          <Card key={s.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{s.label}</p>
                <p className="text-2xl font-bold text-navy">{s.value}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> {s.change}
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                {iconMap[s.icon]}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Projects Table + Revenue */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardTitle>Active Projects</CardTitle>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-500 font-medium">ID</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Address</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Type</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Status</th>
                  <th className="text-right py-3 text-gray-500 font-medium">Value</th>
                </tr>
              </thead>
              <tbody>
                {activeProjects.map((p) => (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 font-medium text-navy">{p.id}</td>
                    <td className="py-3 text-gray-600">{p.address}</td>
                    <td className="py-3 text-gray-600">{p.type}</td>
                    <td className="py-3"><Badge variant={statusColors[p.status] || "default"}>{p.status}</Badge></td>
                    <td className="py-3 text-right font-semibold">{formatCurrency(p.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardTitle>Revenue Breakdown</CardTitle>
          <DonutChartComponent data={platformRevenue} height={250} />
        </Card>
      </div>

      {/* Growth + Notifications */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardTitle>Platform Growth</CardTitle>
          <LineChartComponent
            data={growthData}
            xKey="month"
            lines={[
              { dataKey: "users", color: "#1B2A4A", name: "Users" },
              { dataKey: "revenue", color: "#8B1A1A", name: "Revenue ($)" },
            ]}
          />
        </Card>

        <Card>
          <CardTitle>Recent Notifications</CardTitle>
          <div className="space-y-3 mt-4">
            {notifications.map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Bell className={`h-4 w-4 mt-0.5 shrink-0 ${
                  n.type === "success" ? "text-green-600" :
                  n.type === "warning" ? "text-amber-500" : "text-blue-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardTitle>Quick Actions</CardTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {adminActions.map((a) => (
            <button
              key={a.label}
              onClick={() => showToast(`${a.label} - Coming soon!`)}
              className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-left cursor-pointer"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-3">
                {iconMap[a.icon]}
              </div>
              <h4 className="font-semibold text-navy text-sm">{a.label}</h4>
              <p className="text-xs text-gray-500 mt-1">{a.description}</p>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
