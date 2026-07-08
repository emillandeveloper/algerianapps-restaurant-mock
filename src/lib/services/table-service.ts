import { mockTables } from "@/lib/mock/tables";

export function getTablesByRestaurantId(id: string) {
  return id === "restaurant-flow" ? mockTables : [];
}
