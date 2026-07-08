import {
  mockBottlenecks,
  mockManagerMetrics,
  mockOrderStatusDistribution,
  mockPeakHours,
  mockRevenueByHour,
  mockStaffMetrics,
  mockTopSellingDishes,
} from "@/lib/mock/metrics";

export function getManagerMetricsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockManagerMetrics : [];
}

export function getPeakHoursByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockPeakHours : [];
}

export function getRevenueByHourByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockRevenueByHour : [];
}

export function getOrderStatusDistributionByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockOrderStatusDistribution : [];
}

export function getTopSellingDishesByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockTopSellingDishes : [];
}

export function getBottlenecksByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockBottlenecks : [];
}

export function getStaffMetricsByRestaurant(id: string) {
  return id === "restaurant-flow" ? mockStaffMetrics : [];
}
