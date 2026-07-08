import type { Table } from "@/lib/types";

export const mockTables: Table[] = [
  { id: "table-8", restaurantId: "restaurant-flow", branchId: "branch-main", number: 8, seats: 4, zone: "Terrace", qrLink: "/table/8", status: "active" },
  { id: "table-12", restaurantId: "restaurant-flow", branchId: "branch-main", number: 12, seats: 2, zone: "Window", qrLink: "/table/12", status: "active" },
  { id: "table-15", restaurantId: "restaurant-flow", branchId: "branch-main", number: 15, seats: 6, zone: "Main Room", qrLink: "/table/15", status: "active" },
  { id: "table-21", restaurantId: "restaurant-flow", branchId: "branch-main", number: 21, seats: 4, zone: "Patio", qrLink: "/table/21", status: "disabled" },
];
