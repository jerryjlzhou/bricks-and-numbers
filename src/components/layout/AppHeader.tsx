"use client";

import { Bell, Search, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AppHeader({ userName, role }: { userName: string; role: string }) {
  const { showToast } = useApp();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-navy/20"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => showToast("No new notifications")}
          className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <Bell className="h-5 w-5 text-gray-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-maroon rounded-full" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-navy">{userName}</p>
            <p className="text-xs text-gray-500">{role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
