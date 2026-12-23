export interface DashboardMetric {
  label: string;
  value: string;
  detail: string;
  icon: string;
  tone: "blue" | "green" | "violet" | "orange";
  progress?: number;
  progressLabel?: string;
  badges?: { label: string; tone: "danger" | "warning" | "success" | "neutral" }[];
}

export interface PortfolioPoint {
  name: string;
  total: number;
  collected: number;
  realized: string;
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: "Portfolio Capacity",
    value: "1,240",
    detail: "Units Total",
    icon: "pi pi-building",
    tone: "blue",
    progress: 94.2,
    progressLabel: "94.2% Occupied",
  },
  {
    label: "Billing Collection",
    value: "MMK 482,950",
    detail: "94.2% Collected",
    icon: "pi pi-wallet",
    tone: "green",
    progress: 94.2,
    progressLabel: "94.2% Collected",
    badges: [
      { label: "MMK 29,450 Overdue", tone: "warning" },
      { label: "58 units Pending", tone: "neutral" },
    ],
  },
  {
    label: "Active Work Orders",
    value: "28",
    detail: "Cases Open",
    icon: "pi pi-wrench",
    tone: "violet",
    badges: [
      { label: "6 Unassigned", tone: "danger" },
      { label: "18 In Progress", tone: "warning" },
      { label: "4 Completed", tone: "success" },
    ],
  },
  {
    label: "Amenity Utilization",
    value: "42",
    detail: "Bookings Today",
    icon: "pi pi-star",
    tone: "orange",
    badges: [
      { label: "6 Cancelled", tone: "danger" },
      { label: "18 Booked", tone: "warning" },
      { label: "4 Completed", tone: "success" },
    ],
  },
];

export const portfolioPoints: PortfolioPoint[] = [
  { name: "Grand Horizon", total: 96, collected: 68, realized: "96.0% realized" },
  { name: "Serenity Bay", total: 82, collected: 57, realized: "92.4% realized" },
  { name: "Emerald Heights", total: 68, collected: 48, realized: "95.1% realized" },
  { name: "Skyline Residences", total: 45, collected: 33, realized: "91.0% realized" },
];
