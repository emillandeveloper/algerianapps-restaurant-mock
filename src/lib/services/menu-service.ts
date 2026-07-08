import { mockMenuCategories, mockMenuItems, mockMenuTags } from "@/lib/mock/menu";

export function getMenuCategoriesByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockMenuCategories : [];
}

export function getMenuTagsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockMenuTags : [];
}

export function getMenuItemsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockMenuItems : [];
}
