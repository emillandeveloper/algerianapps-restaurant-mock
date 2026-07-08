import type { StaffMember } from "@/lib/types";

export const mockStaffMembers: StaffMember[] = [
  { id: "staff-1", restaurantId: "restaurant-flow", branchId: "branch-main", name: "Lina Benali", role: "Owner", area: "Front of house", status: "active" },
  { id: "staff-2", restaurantId: "restaurant-flow", branchId: "branch-main", name: "Amir Khelifi", role: "Manager", area: "Service", status: "active" },
  { id: "staff-3", restaurantId: "restaurant-flow", branchId: "branch-main", name: "Nadia Rahmani", role: "Waiter", area: "Terrace", status: "active" },
  { id: "staff-4", restaurantId: "restaurant-flow", branchId: "branch-main", name: "Sofiane Dali", role: "Kitchen", area: "Hot line", status: "active" },
  { id: "staff-5", restaurantId: "restaurant-flow", branchId: "branch-main", name: "Meriem Belkacem", role: "Cashier", area: "Checkout", status: "disabled" },
];
