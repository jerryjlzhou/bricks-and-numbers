import { AdminProject, Notification } from "@/types";

export const adminStats = [
  { label: "Total Users", value: "1,247", change: "+12%", icon: "Users" },
  { label: "Active Projects", value: "384", change: "+8%", icon: "Building" },
  { label: "Revenue (MTD)", value: "$127K", change: "+23%", icon: "DollarSign" },
  { label: "Reports Generated", value: "2,891", change: "+15%", icon: "FileText" },
];

export const activeProjects: AdminProject[] = [
  { id: "P001", address: "42 Wallaby Way, Sydney", type: "Townhouses", status: "In Progress", value: 2400000, owner: "Ryan Developer" },
  { id: "P002", address: "15 Ocean Drive, Bondi", type: "Apartments", status: "DA Submitted", value: 5800000, owner: "Michael Chen" },
  { id: "P003", address: "88 Park Road, Chatswood", type: "Duplex", status: "Complete", value: 1600000, owner: "Sarah Wilson" },
  { id: "P004", address: "7 Harbour St, Manly", type: "Mixed Use", status: "In Progress", value: 8200000, owner: "Alex Thompson" },
  { id: "P005", address: "23 Elm Street, Parramatta", type: "Townhouses", status: "Under Review", value: 3100000, owner: "Jessica Lee" },
];

export const platformRevenue = [
  { name: "Subscriptions", value: 68000, color: "#1B2A4A" },
  { name: "Report Sales", value: 32000, color: "#8B1A1A" },
  { name: "Consulting Fees", value: 18000, color: "#7c3aed" },
  { name: "API Access", value: 9000, color: "#2563eb" },
];

export const growthData = [
  { month: "Jul", users: 420, revenue: 45000 },
  { month: "Aug", users: 510, revenue: 52000 },
  { month: "Sep", users: 620, revenue: 68000 },
  { month: "Oct", users: 780, revenue: 82000 },
  { month: "Nov", users: 950, revenue: 98000 },
  { month: "Dec", users: 1100, revenue: 110000 },
  { month: "Jan", users: 1247, revenue: 127000 },
];

export const notifications: Notification[] = [
  { id: "1", message: "New developer registration: Michael Chen", time: "5 min ago", type: "info" },
  { id: "2", message: "DA approved for 15 Ocean Drive, Bondi", time: "1 hour ago", type: "success" },
  { id: "3", message: "Payment overdue: Project P004", time: "3 hours ago", type: "warning" },
  { id: "4", message: "System maintenance scheduled for tonight", time: "5 hours ago", type: "info" },
  { id: "5", message: "New JV agreement signed: UrbanVenture + Sarah L.", time: "Yesterday", type: "success" },
];

export const adminActions = [
  { label: "Manage Users", icon: "Users", description: "View and manage user accounts" },
  { label: "Review Reports", icon: "FileText", description: "Review pending feasibility reports" },
  { label: "System Settings", icon: "Settings", description: "Configure platform settings" },
  { label: "Analytics", icon: "BarChart3", description: "View detailed analytics" },
];
