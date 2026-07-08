import type { CustomerRequest, KitchenTicket, Order } from "@/lib/types";

export const mockOrders: Order[] = [
  {
    id: "order-101",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 8,
    status: "ready",
    items: [
      { id: "orderitem-1", itemId: "chicken-tajine", name: "Chicken Tajine", quantity: 2, notes: "Extra sauce", priceDzd: 3200 },
      { id: "orderitem-2", itemId: "mint-tea", name: "Mint Tea", quantity: 2, notes: "No sugar", priceDzd: 800 },
    ],
    elapsedMinutes: 18,
    createdAt: "10:15",
    updatedAt: "10:33",
    timeline: {
      createdAt: "10:15",
      acceptedAt: "10:18",
      preparationStartedAt: "10:20",
      readyAt: "10:33",
    },
  },
  {
    id: "order-102",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 12,
    status: "in-preparation",
    items: [
      { id: "orderitem-3", itemId: "couscous-royal", name: "Couscous Royal", quantity: 1, notes: "Less spice", priceDzd: 4200 },
    ],
    elapsedMinutes: 24,
    createdAt: "10:05",
    updatedAt: "10:29",
    timeline: {
      createdAt: "10:05",
      acceptedAt: "10:09",
      preparationStartedAt: "10:12",
    },
  },
  {
    id: "order-103",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 15,
    status: "accepted",
    items: [
      { id: "orderitem-4", itemId: "merguez", name: "Grilled Merguez", quantity: 3, notes: "Bring sauces", priceDzd: 2600 },
      { id: "orderitem-5", itemId: "lava-cake", name: "Chocolate Lava Cake", quantity: 2, notes: "", priceDzd: 1700 },
    ],
    elapsedMinutes: 12,
    createdAt: "09:50",
    updatedAt: "10:02",
    timeline: {
      createdAt: "09:50",
      acceptedAt: "09:58",
    },
  },
];

export const mockKitchenTickets: KitchenTicket[] = [
  {
    id: "ticket-1",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 8,
    items: [
      { name: "Chicken Tajine", quantity: 2, note: "Extra sauce" },
      { name: "Mint Tea", quantity: 2, note: "No sugar" },
    ],
    status: "ready",
    elapsedMinutes: 18,
    delayed: false,
  },
  {
    id: "ticket-2",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 12,
    items: [{ name: "Couscous Royal", quantity: 1, note: "Less spice" }],
    status: "in-preparation",
    elapsedMinutes: 24,
    delayed: true,
  },
  {
    id: "ticket-3",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 15,
    items: [
      { name: "Grilled Merguez", quantity: 3, note: "Bring sauces" },
      { name: "Chocolate Lava Cake", quantity: 2 },
    ],
    status: "accepted",
    elapsedMinutes: 12,
    delayed: false,
  },
];

export const mockCustomerRequests: CustomerRequest[] = [
  {
    id: "request-1",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 8,
    type: "waiter-call",
    status: "pending",
    message: "Customer requested a refill and a quick check-in.",
    elapsedMinutes: 7,
    createdAt: "10:26",
  },
  {
    id: "request-2",
    restaurantId: "restaurant-flow",
    branchId: "branch-main",
    tableNumber: 21,
    type: "bill-request",
    status: "pending",
    message: "Guests are ready for the bill after dessert.",
    elapsedMinutes: 4,
    createdAt: "10:29",
  },
];
