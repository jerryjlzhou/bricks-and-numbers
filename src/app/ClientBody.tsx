"use client";

import { AppProvider } from "@/context/AppContext";
import Toast from "@/components/ui/Toast";

export default function ClientBody({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      {children}
      <Toast />
    </AppProvider>
  );
}
