"use client";

import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";

const sidebarItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Users", href: "/admin/dashboard", icon: "Users" },
  { label: "Projects", href: "/admin/dashboard", icon: "Building" },
  { label: "Reports", href: "/admin/dashboard", icon: "FileText" },
  { label: "Settings", href: "/admin/dashboard", icon: "Info" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppSidebar items={sidebarItems} accentColor="bg-purple-600" />
      <div className="ml-56">
        <AppHeader userName="Emma James" role="Administrator" />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
