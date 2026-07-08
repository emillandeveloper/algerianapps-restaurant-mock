import { mockCustomerRequests, mockKitchenTickets, mockOrders } from "@/lib/mock/orders";

export function getOrdersByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockOrders : [];
}

export function getKitchenTicketsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockKitchenTickets : [];
}

export function getCustomerRequestsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockCustomerRequests : [];
}
