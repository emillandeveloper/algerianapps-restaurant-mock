export type OrderStatus = "new" | "accepted" | "in-preparation" | "ready" | "served" | "completed";
export type RequestType = "waiter-call" | "bill-request";
export type RequestStatus = "pending" | "acknowledged";
export type MenuItemStatus = "active" | "hidden" | "sold-out";
export type PreparationStation = "Kitchen" | "Bar" | "Dessert";
export type StaffRole = "Owner" | "Manager" | "Waiter" | "Kitchen" | "Cashier";
export type StaffStatus = "active" | "disabled";
export type TableStatus = "active" | "disabled";

export interface RestaurantInfo {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  city: string;
  currency: string;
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
  rtlSupportPlanned: boolean;
}

export interface Branch {
  id: string;
  restaurantId: string;
  name: string;
  location: string;
  tables: Table[];
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  city: string;
  currency: string;
  settings: RestaurantSettings;
  branches: Branch[];
}

export interface MenuCategory {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  order: number;
}

export interface MenuTag {
  id: string;
  restaurantId: string;
  label: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  priceDzd: number;
  categoryId: string;
  tags: string[];
  status: MenuItemStatus;
  preparationStation: PreparationStation;
}

export interface Table {
  id: string;
  restaurantId: string;
  branchId: string;
  number: number;
  seats: number;
  zone: string;
  qrLink: string;
  status: TableStatus;
}

export interface StaffMember {
  id: string;
  restaurantId: string;
  branchId: string;
  name: string;
  role: StaffRole;
  area: string;
  status: StaffStatus;
}

export interface OrderItem {
  id: string;
  itemId: string;
  name: string;
  quantity: number;
  notes: string;
  priceDzd: number;
}

export interface Order {
  id: string;
  restaurantId: string;
  branchId: string;
  tableNumber: number;
  status: OrderStatus;
  items: OrderItem[];
  elapsedMinutes: number;
  createdAt: string;
  updatedAt: string;
  timeline: {
    createdAt: string;
    acceptedAt?: string;
    preparationStartedAt?: string;
    readyAt?: string;
    servedAt?: string;
    completedAt?: string;
  };
}

export interface CustomerRequest {
  id: string;
  restaurantId: string;
  branchId: string;
  tableNumber: number;
  type: RequestType;
  status: RequestStatus;
  message: string;
  elapsedMinutes: number;
  createdAt: string;
}

export interface KitchenTicket {
  id: string;
  restaurantId: string;
  branchId: string;
  tableNumber: number;
  items: Array<{ name: string; quantity: number; note?: string }>;
  status: OrderStatus;
  elapsedMinutes: number;
  delayed?: boolean;
}

export interface ManagerMetrics {
  label: string;
  value: string;
  detail: string;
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
  status: TableStatus;
}
