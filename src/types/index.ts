export type UserType = "developer" | "landowner" | "admin" | null;

export interface AppState {
  userType: UserType;
  isLoggedIn: boolean;
  userName: string;
  address: string;
}

export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
}

export interface FinancialScenario {
  name: string;
  totalCost: number;
  revenue: number;
  profit: number;
  roi: number;
  timeline: string;
  dwellings: number;
}

export interface RiskCard {
  title: string;
  level: "low" | "medium" | "high";
  description: string;
  details: string[];
}

export interface DeveloperOffer {
  company: string;
  amount: number;
  rating: number;
  reviews: number;
  type: string;
  timeline: string;
  conditions: string[];
}

export interface DAStep {
  step: number;
  title: string;
  description: string;
  status: "complete" | "current" | "upcoming";
  cost?: number;
}

export interface AdminProject {
  id: string;
  address: string;
  type: string;
  status: string;
  value: number;
  owner: string;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  type: "info" | "success" | "warning";
}
