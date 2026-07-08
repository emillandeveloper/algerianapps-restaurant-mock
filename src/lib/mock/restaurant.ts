import type { Branch, Restaurant, RestaurantSettings } from "@/lib/types";

export const mockRestaurantSettings: RestaurantSettings = {
  name: "RestaurantFlow Demo",
  logoPlaceholder: "RF",
  primaryColor: "#f59e0b",
  currency: "DZD",
  serviceFee: 5,
  taxRate: 19,
  defaultLanguage: "French",
  languages: ["French", "Arabic", "English"],
  rtlSupportPlanned: true,
};

export const mockBranches: Branch[] = [
  {
    id: "branch-main",
    restaurantId: "restaurant-flow",
    name: "Main Branch",
    location: "Algiers",
    tables: [],
  },
];

export const mockRestaurant: Restaurant = {
  id: "restaurant-flow",
  name: "RestaurantFlow Demo",
  slug: "restaurantflow-demo",
  tagline: "QR ordering, kitchen coordination, and manager insights for modern restaurants.",
  city: "Algiers",
  currency: "DZD",
  settings: mockRestaurantSettings,
  branches: mockBranches,
};
