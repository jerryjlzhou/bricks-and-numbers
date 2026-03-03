"use client";

import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";

const sidebarItems = [
  { label: "Dashboard", href: "/developer/dashboard", icon: "LayoutDashboard" },
  { label: "Site Input", href: "/developer/site-input", icon: "MapPin" },
  { label: "Constraints", href: "/developer/constraints", icon: "ShieldCheck" },
  { label: "Financials", href: "/developer/financials", icon: "DollarSign" },
  { label: "Summary", href: "/developer/summary", icon: "ClipboardList" },
  { label: "Reports", href: "/developer/reports", icon: "FileText" },
];

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppSidebar items={sidebarItems} />
      <div className="ml-56">
        <AppHeader userName="Ryan Developer" role="Property Developer" />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
