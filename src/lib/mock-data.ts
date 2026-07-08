import type {
  AdminCategory,
  AdminTable,
  KitchenTicket,
  ManagerMetrics,
  MenuCategory,
  MenuItem,
  Order,
  RestaurantInfo,
  RestaurantSettings,
  StaffMember,
  Table,
  TagOption,
  CustomerRequest,
} from "@/lib/types";

export const restaurantInfo: RestaurantInfo = {
  id: "restaurant-flow",
  name: "RestaurantFlow Demo",
  slug: "restaurant-flow",
  tagline: "QR ordering, kitchen coordination, and manager insights for modern restaurants.",
  city: "Algiers",
  currency: "DZD",
};

export const menuCategories: MenuCategory[] = [
  { id: "starters", restaurantId: "restaurant-flow", name: "Starters", description: "Warm welcomes and light bites", order: 1 },
  { id: "mains", restaurantId: "restaurant-flow", name: "Mains", description: "Signature plates and tajines", order: 2 },
  { id: "grill", restaurantId: "restaurant-flow", name: "Grill", description: "Sizzling favorites from the grill", order: 3 },
  { id: "desserts", restaurantId: "restaurant-flow", name: "Desserts", description: "Sweet finishes", order: 4 },
  { id: "drinks", restaurantId: "restaurant-flow", name: "Drinks", description: "Fresh juices and traditional teas", order: 5 },
  { id: "hot-drinks", restaurantId: "restaurant-flow", name: "Hot Drinks", description: "Tea, coffee, and warming specials", order: 6 },
  { id: "traditional", restaurantId: "restaurant-flow", name: "Traditional Dishes", description: "Classic regional recipes", order: 7 },
];

export const adminCategories: AdminCategory[] = [
  { id: "starters", name: "Starters", description: "Warm welcomes and light bites", order: 1 },
  { id: "mains", name: "Mains", description: "Signature plates and tajines", order: 2 },
  { id: "grill", name: "Grill", description: "Sizzling favorites from the grill", order: 3 },
  { id: "desserts", name: "Desserts", description: "Sweet finishes", order: 4 },
  { id: "drinks", name: "Drinks", description: "Fresh juices and traditional teas", order: 5 },
];

export const adminTags: TagOption[] = [
  { id: "popular", label: "Popular" },
  { id: "spicy", label: "Spicy" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "halal", label: "Halal" },
  { id: "gluten-free", label: "Gluten Free" },
  { id: "chefs-choice", label: "Chef’s Choice" },
  { id: "new", label: "New" },
  { id: "traditional", label: "Traditional" },
  { id: "ramadan-special", label: "Ramadan Special" },
  { id: "local-favorite", label: "Local Favorite" },
];

export const menuItems: MenuItem[] = [
  {
    id: "chorba",
    restaurantId: "restaurant-flow",
    name: "Chorba",
    description: "Slow-simmered lamb broth with coriander and lemon.",
    priceDzd: 1800,
    categoryId: "starters",
    tags: ["popular", "hearty"],
    status: "active",
    preparationStation: "Kitchen",
  },
  {
    id: "bourek",
    restaurantId: "restaurant-flow",
    name: "Bourek",
    description: "Golden pastry filled with spiced potatoes and herbs.",
    priceDzd: 1300,
    categoryId: "starters",
    tags: ["vegetarian", "popular"],
    status: "active",
    preparationStation: "Kitchen",
  },
  {
    id: "couscous-royal",
    restaurantId: "restaurant-flow",
    name: "Couscous Royal",
    description: "Tender lamb, chicken, and seasonal vegetables over fluffy couscous.",
    priceDzd: 4200,
    categoryId: "mains",
    tags: ["signature", "family"],
    status: "active",
    preparationStation: "Kitchen",
  },
  {
    id: "chicken-tajine",
    restaurantId: "restaurant-flow",
    name: "Chicken Tajine",
    description: "Apricot and saffron tajine with caramelized onions.",
    priceDzd: 3200,
    categoryId: "mains",
    tags: ["popular", "spicy"],
    status: "active",
    preparationStation: "Kitchen",
  },
  {
    id: "merguez",
    restaurantId: "restaurant-flow",
    name: "Grilled Merguez",
    description: "Smoky lamb sausages served with grilled peppers.",
    priceDzd: 2600,
    categoryId: "grill",
    tags: ["spicy", "grill"],
    status: "active",
    preparationStation: "Kitchen",
  },
  {
    id: "mint-tea",
    restaurantId: "restaurant-flow",
    name: "Mint Tea",
    description: "Fresh mint and green tea with a citrus finish.",
    priceDzd: 800,
    categoryId: "hot-drinks",
    tags: ["traditional", "refreshing"],
    status: "active",
    preparationStation: "Bar",
  },
  {
    id: "hamoud-boualem",
    restaurantId: "restaurant-flow",
    name: "Hamoud Boualem",
    description: "Sparkling citrus soda with a bright, floral profile.",
    priceDzd: 900,
    categoryId: "drinks",
    tags: ["signature"],
    status: "hidden",
    preparationStation: "Bar",
  },
  {
    id: "lava-cake",
    restaurantId: "restaurant-flow",
    name: "Chocolate Lava Cake",
    description: "Warm dark chocolate center with vanilla cream.",
    priceDzd: 1700,
    categoryId: "desserts",
    tags: ["dessert", "popular"],
    status: "sold-out",
    preparationStation: "Dessert",
  },
];

export const adminTables: AdminTable[] = [
  { id: "table-8", number: 8, seats: 4, zone: "Terrace", qrLink: "/table/8", status: "active" },
  { id: "table-12", number: 12, seats: 2, zone: "Window", qrLink: "/table/12", status: "active" },
  { id: "table-15", number: 15, seats: 6, zone: "Main Room", qrLink: "/table/15", status: "active" },
  { id: "table-21", number: 21, seats: 4, zone: "Patio", qrLink: "/table/21", status: "disabled" },
];

export const restaurantSettings: RestaurantSettings = {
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

export const staffMembers: StaffMember[] = [
  { id: "staff-1", restaurantId: "restaurant-flow", branchId: "branch-1", name: "Lina Benali", role: "Owner", area: "Front of house", status: "active" },
  { id: "staff-2", restaurantId: "restaurant-flow", branchId: "branch-1", name: "Amir Khelifi", role: "Manager", area: "Service", status: "active" },
  { id: "staff-3", restaurantId: "restaurant-flow", branchId: "branch-1", name: "Nadia Rahmani", role: "Waiter", area: "Terrace", status: "active" },
  { id: "staff-4", restaurantId: "restaurant-flow", branchId: "branch-1", name: "Sofiane Dali", role: "Kitchen", area: "Hot line", status: "active" },
  { id: "staff-5", restaurantId: "restaurant-flow", branchId: "branch-1", name: "Meriem Belkacem", role: "Cashier", area: "Checkout", status: "disabled" },
];

export const tables: Table[] = [
  { id: "table-8", restaurantId: "restaurant-flow", branchId: "branch-1", number: 8, seats: 4, zone: "Terrace", qrLink: "/table/8", status: "active" },
  { id: "table-12", restaurantId: "restaurant-flow", branchId: "branch-1", number: 12, seats: 2, zone: "Window", qrLink: "/table/12", status: "active" },
  { id: "table-15", restaurantId: "restaurant-flow", branchId: "branch-1", number: 15, seats: 6, zone: "Main Room", qrLink: "/table/15", status: "active" },
  { id: "table-21", restaurantId: "restaurant-flow", branchId: "branch-1", number: 21, seats: 4, zone: "Patio", qrLink: "/table/21", status: "disabled" },
];

export const initialOrders: Order[] = [
  {
    id: "order-101",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
    tableNumber: 8,
    status: "ready",
    items: [
      { id: "order-101-item-1", itemId: "chicken-tajine", name: "Chicken Tajine", quantity: 2, notes: "Extra sauce", priceDzd: 3200 },
      { id: "order-101-item-2", itemId: "mint-tea", name: "Mint Tea", quantity: 2, notes: "No sugar", priceDzd: 800 },
    ],
    elapsedMinutes: 18,
    createdAt: "10:15",
    updatedAt: "10:15",
    timeline: { createdAt: "10:15", readyAt: "10:33" },
  },
  {
    id: "order-102",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
    tableNumber: 12,
    status: "in-preparation",
    items: [
      { id: "order-102-item-1", itemId: "couscous-royal", name: "Couscous Royal", quantity: 1, notes: "Less spice", priceDzd: 4200 },
    ],
    elapsedMinutes: 24,
    createdAt: "10:05",
    updatedAt: "10:05",
    timeline: { createdAt: "10:05", preparationStartedAt: "10:10" },
  },
  {
    id: "order-103",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
    tableNumber: 15,
    status: "accepted",
    items: [
      { id: "order-103-item-1", itemId: "merguez", name: "Grilled Merguez", quantity: 3, notes: "Bring sauces", priceDzd: 2600 },
      { id: "order-103-item-2", itemId: "lava-cake", name: "Chocolate Lava Cake", quantity: 2, notes: "", priceDzd: 1700 },
    ],
    elapsedMinutes: 12,
    createdAt: "09:50",
    updatedAt: "09:50",
    timeline: { createdAt: "09:50", acceptedAt: "09:52" },
  },
];

export const initialKitchenTickets: KitchenTicket[] = [
  {
    id: "ticket-1",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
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
    branchId: "branch-1",
    tableNumber: 12,
    items: [{ name: "Couscous Royal", quantity: 1, note: "Less spice" }],
    status: "in-preparation",
    elapsedMinutes: 24,
    delayed: true,
  },
  {
    id: "ticket-3",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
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

export const initialWaiterRequests: CustomerRequest[] = [
  {
    id: "request-1",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
    tableNumber: 8,
    type: "waiter-call",
    status: "pending",
    message: "Customer requested a refill and a quick check-in.",
    elapsedMinutes: 7,
    createdAt: "10:20",
  },
  {
    id: "request-2",
    restaurantId: "restaurant-flow",
    branchId: "branch-1",
    tableNumber: 21,
    type: "bill-request",
    status: "pending",
    message: "Guests are ready for the bill after dessert.",
    elapsedMinutes: 4,
    createdAt: "10:25",
  },
];

export const managerMetrics: ManagerMetrics[] = [
  { label: "Today’s revenue", value: "€18,540", detail: "+12% vs yesterday" },
  { label: "Orders today", value: "128", detail: "8 tables on peak turnover" },
  { label: "Avg ticket", value: "€145", detail: "Up from €132 last week" },
  { label: "Prep time", value: "14m", detail: "2m faster than target" },
  { label: "Serving time", value: "6m", detail: "Steady service pace" },
  { label: "Active tables", value: "19", detail: "4 tables need attention" },
];

export const peakHours = [
  { label: "12:00", value: 42 },
  { label: "13:00", value: 78 },
  { label: "18:00", value: 92 },
  { label: "19:00", value: 86 },
  { label: "20:00", value: 64 },
];

export const revenueByHour = [
  { label: "11:00", value: 8200 },
  { label: "12:00", value: 10800 },
  { label: "13:00", value: 13200 },
  { label: "18:00", value: 15400 },
  { label: "19:00", value: 14600 },
  { label: "20:00", value: 11800 },
];

export const orderStatusDistribution = [
  { label: "Ready", value: 34 },
  { label: "Preparing", value: 21 },
  { label: "Served", value: 28 },
  { label: "Completed", value: 17 },
];

export const topSellingDishes = [
  { name: "Chicken Tajine", value: 31 },
  { name: "Couscous Royal", value: 26 },
  { name: "Grilled Merguez", value: 20 },
  { name: "Chocolate Lava Cake", value: 18 },
];

export const bottlenecks = [
  "Grill station is the slowest handoff point in the 19:00 window.",
  "Dessert plating is piling up when two tables check out at once.",
  "Table 21 requires a fast bill handoff to keep the patio flowing.",
];

export const staffMetrics = [
  { label: "Waiter response", value: "4.2m", detail: "Fast response on terrace" },
  { label: "Served orders", value: "87", detail: "Highest on floor 2" },
  { label: "Kitchen prep", value: "13.8m", detail: "Strong during lunch peak" },
];
