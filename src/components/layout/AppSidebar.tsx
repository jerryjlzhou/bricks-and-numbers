"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import {
  LayoutDashboard, MapPin, ShieldCheck, DollarSign, ClipboardList,
  FileText, Home, Building, Users, Handshake, Lock, Info
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="h-5 w-5" />,
  MapPin: <MapPin className="h-5 w-5" />,
  ShieldCheck: <ShieldCheck className="h-5 w-5" />,
  DollarSign: <DollarSign className="h-5 w-5" />,
  ClipboardList: <ClipboardList className="h-5 w-5" />,
  FileText: <FileText className="h-5 w-5" />,
  Home: <Home className="h-5 w-5" />,
  Building: <Building className="h-5 w-5" />,
  Users: <Users className="h-5 w-5" />,
  Handshake: <Handshake className="h-5 w-5" />,
  Lock: <Lock className="h-5 w-5" />,
  Info: <Info className="h-5 w-5" />,
};

interface SidebarProps {
  items: { label: string; href: string; icon: string }[];
  accentColor?: string;
}

export default function AppSidebar({ items, accentColor = "bg-maroon" }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-56 bg-navy flex flex-col z-40">
      <div className="p-5 border-b border-white/10">
        <Logo dark />
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? cn(accentColor, "text-white shadow-sm")
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {iconMap[item.icon] || <LayoutDashboard className="h-5 w-5" />}
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </aside>
  );
}
