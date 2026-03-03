"use client";

import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";

const sidebarItems = [
  { label: "Dashboard", href: "/landowner/dashboard", icon: "LayoutDashboard" },
  { label: "Property Info", href: "/landowner/property-info", icon: "Home" },
  { label: "Dev Options", href: "/landowner/development-options", icon: "Building" },
  { label: "Offers", href: "/landowner/offers", icon: "Users" },
  { label: "DA Pathway", href: "/landowner/da-pathway", icon: "FileText" },
  { label: "JV Agreement", href: "/landowner/jv-agreement", icon: "Handshake" },
  { label: "Escrow", href: "/landowner/escrow-complete", icon: "Lock" },
];

export default function LandownerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppSidebar items={sidebarItems} accentColor="bg-green-600" />
      <div className="ml-56">
        <AppHeader userName="Sarah Landowner" role="Property Owner" />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
