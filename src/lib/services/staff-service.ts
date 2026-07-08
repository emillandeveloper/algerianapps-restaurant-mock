import { mockStaffMembers } from "@/lib/mock/staff";

export function getStaffMembersByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockStaffMembers : [];
}
