import { mockRestaurant, mockRestaurantSettings } from "@/lib/mock/restaurant";
import { mockBranches } from "@/lib/mock/restaurant";

export function getRestaurantById(id: string) {
  return id === mockRestaurant.id ? mockRestaurant : null;
}

export function getRestaurantSettingsById(id: string) {
  return id === mockRestaurant.id ? mockRestaurantSettings : null;
}

export function getBranchesByRestaurantId(id: string) {
  return id === mockRestaurant.id ? mockBranches : [];
}
