import type { ManagerMetrics } from "@/lib/types";

export const mockManagerMetrics: ManagerMetrics[] = [
  { label: "Today’s revenue", value: "€18,540", detail: "+12% vs yesterday" },
  { label: "Orders today", value: "128", detail: "8 tables on peak turnover" },
  { label: "Avg ticket", value: "€145", detail: "Up from €132 last week" },
  { label: "Prep time", value: "14m", detail: "2m faster than target" },
  { label: "Serving time", value: "6m", detail: "Steady service pace" },
  { label: "Active tables", value: "19", detail: "4 tables need attention" },
];

export const mockPeakHours = [
  { label: "12:00", value: 42 },
  { label: "13:00", value: 78 },
  { label: "18:00", value: 92 },
  { label: "19:00", value: 86 },
  { label: "20:00", value: 64 },
];

export const mockRevenueByHour = [
  { label: "11:00", value: 8200 },
  { label: "12:00", value: 10800 },
  { label: "13:00", value: 13200 },
  { label: "18:00", value: 15400 },
  { label: "19:00", value: 14600 },
  { label: "20:00", value: 11800 },
];

export const mockOrderStatusDistribution = [
  { label: "Ready", value: 34 },
  { label: "Preparing", value: 21 },
  { label: "Served", value: 28 },
  { label: "Completed", value: 17 },
];

export const mockTopSellingDishes = [
  { name: "Chicken Tajine", value: 31 },
  { name: "Couscous Royal", value: 26 },
  { name: "Grilled Merguez", value: 20 },
  { name: "Chocolate Lava Cake", value: 18 },
];

export const mockBottlenecks = [
  "Grill station is the slowest handoff point in the 19:00 window.",
  "Dessert plating is piling up when two tables check out at once.",
  "Table 21 requires a fast bill handoff to keep the patio flowing.",
];

export const mockStaffMetrics = [
  { label: "Waiter response", value: "4.2m", detail: "Fast response on terrace" },
  { label: "Served orders", value: "87", detail: "Highest on floor 2" },
  { label: "Kitchen prep", value: "13.8m", detail: "Strong during lunch peak" },
];
