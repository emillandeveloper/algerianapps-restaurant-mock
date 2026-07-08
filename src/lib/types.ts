export type OrderStatus = "new" | "accepted" | "preparing" | "ready" | "served" | "completed";
export type RequestType = "waiter-call" | "bill-request";
export type RequestStatus = "pending" | "acknowledged";

export interface RestaurantInfo {
  name: string;
  tagline: string;
  city: string;
  currency: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
}

export type MenuItemAvailability = "active" | "hidden" | "sold-out";
export type MenuItemPreparationStation = "Kitchen" | "Bar" | "Dessert";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceDzd: number;
  categoryId: string;
  tags: string[];
  availability: MenuItemAvailability;
  preparationStation: MenuItemPreparationStation;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
  zone: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface TagOption {
  id: string;
  label: string;
}

export interface AdminTable {
  id: string;
  number: number;
  seats: number;
  zone: string;
  qrLink: string;
  status: "active" | "disabled";
}

export interface RestaurantSettings {
  name: string;
  logoPlaceholder: string;
  primaryColor: string;
  currency: string;
  serviceFee: number;
  taxRate: number;
  defaultLanguage: string;
  languages: string[];
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  area: string;
  status: "active" | "disabled";
}

export interface OrderItemDraft {
  itemId: string;
  name: string;
  quantity: number;
  notes: string;
  priceDzd: number;
}

export interface Order {
  id: string;
  tableNumber: number;
  status: OrderStatus;
  items: OrderItemDraft[];
  elapsedMinutes: number;
  createdAt: string;
}

export interface KitchenTicket {
  id: string;
  tableNumber: number;
  items: Array<{ name: string; quantity: number; note?: string }>;
  status: "new" | "accepted" | "preparing" | "ready";
  elapsedMinutes: number;
  delayed?: boolean;
}

export interface WaiterRequest {
  id: string;
  tableNumber: number;
  type: RequestType;
  status: RequestStatus;
  message: string;
  elapsedMinutes: number;
}

export interface ManagerMetric {
  label: string;
  value: string;
  detail: string;
}
