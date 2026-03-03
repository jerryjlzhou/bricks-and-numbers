import { FinancialScenario, RiskCard } from "@/types";

export const siteOverview = {
  address: "42 Wallaby Way, Sydney NSW 2000",
  zoning: "R3 Medium Density",
  lotSize: "650 m²",
  frontage: "18.5m",
  depth: "35.1m",
  fsr: 0.9,
  heightLimit: "11m (3 storeys)",
  heritage: "None",
  bushfire: "No",
  flood: "Low Risk",
  residualValue: 1750000,
  dwellings: 4,
  estimatedROI: 22,
  buildCost: 1200000,
};

export const financialScenarios: FinancialScenario[] = [
  {
    name: "Duplex (2 Dwellings)",
    totalCost: 850000,
    revenue: 1400000,
    profit: 550000,
    roi: 18.5,
    timeline: "12 months",
    dwellings: 2,
  },
  {
    name: "4 Townhouses",
    totalCost: 1200000,
    revenue: 2400000,
    profit: 1200000,
    roi: 22.0,
    timeline: "18 months",
    dwellings: 4,
  },
];

export const riskCards: RiskCard[] = [
  {
    title: "Zoning Compliance",
    level: "low",
    description: "Site is zoned R3 Medium Density - compliant with proposed development",
    details: [
      "Permitted dwelling types: Townhouses, Villas, Apartments",
      "Minimum lot size per dwelling: 150m²",
      "Current proposal meets all requirements",
    ],
  },
  {
    title: "Environmental",
    level: "low",
    description: "No significant environmental constraints identified",
    details: [
      "No heritage items on or near site",
      "Not in bushfire prone area",
      "Low flood risk zone",
    ],
  },
  {
    title: "Planning Controls",
    level: "medium",
    description: "Some design requirements need careful consideration",
    details: [
      "Height limit: 11m (3 storeys) - tight for 4 townhouses",
      "Setback requirements: 6m front, 3m side, 6m rear",
      "Deep soil zone: minimum 15% of site area",
    ],
  },
  {
    title: "Market Risk",
    level: "medium",
    description: "Market conditions are stable with moderate growth forecast",
    details: [
      "Median house price growth: 4.2% p.a.",
      "Rental vacancy rate: 1.8%",
      "Construction cost inflation: 3.5% forecast",
    ],
  },
];

export const complianceSteps = [
  { label: "Pre-DA Consultation", status: "complete" as const },
  { label: "DA Submission", status: "current" as const },
  { label: "Assessment Period", status: "upcoming" as const },
  { label: "DA Approval", status: "upcoming" as const },
  { label: "CC Issuance", status: "upcoming" as const },
];

export const dashboardMetrics = [
  { label: "Residual Land Value", value: "$1.75M", change: "+12%" },
  { label: "Max Dwellings", value: "4", change: "Townhouses" },
  { label: "Estimated ROI", value: "22%", change: "+3.5%" },
  { label: "Build Cost Est.", value: "$1.2M", change: "±10%" },
];

export const revenueData = [
  { month: "Jan", revenue: 0, cost: 150000 },
  { month: "Feb", revenue: 0, cost: 280000 },
  { month: "Mar", revenue: 0, cost: 420000 },
  { month: "Apr", revenue: 0, cost: 560000 },
  { month: "May", revenue: 0, cost: 700000 },
  { month: "Jun", revenue: 200000, cost: 840000 },
  { month: "Jul", revenue: 400000, cost: 920000 },
  { month: "Aug", revenue: 600000, cost: 1000000 },
  { month: "Sep", revenue: 1000000, cost: 1050000 },
  { month: "Oct", revenue: 1400000, cost: 1100000 },
  { month: "Nov", revenue: 1800000, cost: 1150000 },
  { month: "Dec", revenue: 2400000, cost: 1200000 },
];

export const costBreakdown = [
  { name: "Land", value: 650000, color: "#1B2A4A" },
  { name: "Construction", value: 720000, color: "#8B1A1A" },
  { name: "Professional Fees", value: 85000, color: "#2563eb" },
  { name: "Council Fees", value: 45000, color: "#16a34a" },
  { name: "Marketing", value: 35000, color: "#d97706" },
  { name: "Contingency", value: 65000, color: "#7c3aed" },
];
