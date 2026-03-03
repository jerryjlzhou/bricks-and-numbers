import { DeveloperOffer, DAStep } from "@/types";

export const propertyOverview = {
  address: "42 Wallaby Way, Sydney NSW 2000",
  estimatedValue: { low: 1850000, high: 2050000 },
  lotSize: "650 m²",
  zoning: "R3 Medium Density",
  riskLevel: "Low",
  developmentPotential: "High",
};

export const developmentOptions = [
  {
    id: "sell",
    title: "Sell As-Is",
    description: "Sell your property on the open market at current value",
    estimatedReturn: 1850000,
    timeline: "2-3 months",
    risk: "Low",
    effort: "Minimal",
    icon: "DollarSign",
  },
  {
    id: "sell-da",
    title: "Sell With DA Approval",
    description: "Obtain DA approval first to increase property value by 15-25%",
    estimatedReturn: 2200000,
    timeline: "6-9 months",
    risk: "Medium",
    effort: "Moderate",
    icon: "FileText",
  },
  {
    id: "jv",
    title: "Joint Venture",
    description: "Partner with a developer to share profits from the development",
    estimatedReturn: 2800000,
    timeline: "18-24 months",
    risk: "Medium-High",
    effort: "Active involvement",
    icon: "Handshake",
  },
];

export const developerOffers: DeveloperOffer[] = [
  {
    company: "Riviera Developments",
    amount: 1950000,
    rating: 4.8,
    reviews: 127,
    type: "Full Purchase",
    timeline: "60-day settlement",
    conditions: [
      "Subject to DA approval",
      "10% deposit on exchange",
      "Flexible settlement date",
    ],
  },
  {
    company: "EverBuild Properties",
    amount: 2100000,
    rating: 4.5,
    reviews: 89,
    type: "Purchase + DA",
    timeline: "90-day settlement",
    conditions: [
      "DA to be obtained by purchaser",
      "5% deposit on exchange",
      "Building inspection clause",
    ],
  },
  {
    company: "UrbanVenture Group",
    amount: 2800000,
    rating: 4.9,
    reviews: 203,
    type: "Joint Venture",
    timeline: "18-month project",
    conditions: [
      "50/50 profit share",
      "Landowner retains 1 dwelling",
      "Weekly progress reports",
      "$200K escrow deposit",
    ],
  },
];

export const daSteps: DAStep[] = [
  {
    step: 1,
    title: "Pre-DA Consultation",
    description: "Meet with council planners to discuss your proposal and get feedback",
    status: "complete",
    cost: 500,
  },
  {
    step: 2,
    title: "Prepare DA Documents",
    description: "Engage architects and planners to prepare submission documents",
    status: "current",
    cost: 15000,
  },
  {
    step: 3,
    title: "Submit DA Application",
    description: "Lodge the development application with your local council",
    status: "upcoming",
    cost: 8500,
  },
  {
    step: 4,
    title: "DA Assessment & Approval",
    description: "Council reviews your application (typically 40-60 business days)",
    status: "upcoming",
  },
];

export const verifiedExperts = [
  { name: "Smith & Associates", role: "Town Planners", rating: 4.9, fee: "$3,500" },
  { name: "ArchDesign Studio", role: "Architects", rating: 4.7, fee: "$8,000" },
  { name: "GeoSurvey Pros", role: "Surveyors", rating: 4.8, fee: "$2,500" },
];

export const jvAgreement = {
  developer: "UrbanVenture Group",
  landownerShare: 50,
  developerShare: 50,
  escrowAmount: 200000,
  escrowDeposited: 200000,
  projectValue: 2800000,
  milestones: [
    { label: "Escrow Deposit", amount: 200000, status: "complete" as const },
    { label: "DA Approval", amount: 0, status: "current" as const },
    { label: "Construction Start", amount: 0, status: "upcoming" as const },
    { label: "Practical Completion", amount: 0, status: "upcoming" as const },
    { label: "Final Settlement", amount: 2600000, status: "upcoming" as const },
  ],
};

export const escrowData = {
  totalPayout: 230000,
  depositAmount: 200000,
  interestEarned: 30000,
  paymentHistory: [
    { date: "2024-01-15", description: "Initial Escrow Deposit", amount: 200000, type: "deposit" },
    { date: "2024-06-01", description: "Interest Payment Q1", amount: 7500, type: "interest" },
    { date: "2024-09-01", description: "Interest Payment Q2", amount: 7500, type: "interest" },
    { date: "2024-12-01", description: "Interest Payment Q3", amount: 7500, type: "interest" },
    { date: "2025-03-01", description: "Interest Payment Q4", amount: 7500, type: "interest" },
  ],
};

export const landownerDashboardMetrics = [
  { label: "Property Value", value: "$1.85M - $2.05M", icon: "Home" },
  { label: "Development Options", value: "3 Available", icon: "Building" },
  { label: "Risk Level", value: "Low", icon: "Shield" },
  { label: "Developer Interest", value: "5 Offers", icon: "Users" },
];
