"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import type { MenuItem, OrderItem, OrderStatus } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { getMenuCategoriesByRestaurant, getMenuItemsByRestaurant } from "@/lib/services/menu-service";
import { getRestaurantById } from "@/lib/services/restaurant-service";
import { getTablesByRestaurantId } from "@/lib/services/table-service";

const statusSteps: OrderStatus[] = ["new", "accepted", "in-preparation", "ready", "served", "completed"];

export default function TablePage() {
  const params = useParams<{ tableId: string }>();
  const restaurant = getRestaurantById("restaurant-flow");
  const tables = getTablesByRestaurantId("restaurant-flow");
  const menuCategories = getMenuCategoriesByRestaurant("restaurant-flow");
  const menuItems = getMenuItemsByRestaurant("restaurant-flow");
  const table = tables.find((item) => item.id === `table-${params.tableId}`) ?? tables[0];
  const [activeCategory, setActiveCategory] = useState("starters");
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("new");

  const filteredItems = useMemo(
    () => menuItems.filter((item) => item.categoryId === activeCategory),
    [activeCategory],
  );

  const addToCart = (item: MenuItem) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.itemId === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.itemId === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...current, { id: `${item.id}-${Date.now()}`, itemId: item.id, name: item.name, quantity: 1, notes: "", priceDzd: item.priceDzd }];
    });
    setFeedback(`${item.name} added to the order.`);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((current) =>
      current
        .map((entry) => (entry.itemId === itemId ? { ...entry, quantity: Math.max(0, entry.quantity + delta) } : entry))
        .filter((entry) => entry.quantity > 0),
    );
  };

  const updateNote = (itemId: string, notes: string) => {
    setCart((current) => current.map((entry) => (entry.itemId === itemId ? { ...entry, notes } : entry)));
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      setFeedback("Choose at least one dish before placing the order.");
      return;
    }

    setOrderStatus("accepted");
    setCart([]);
    setFeedback("Order sent to the kitchen. A waiter will confirm it shortly.");
  };

  const requestSupport = (type: "waiter" | "bill") => {
    setFeedback(type === "waiter" ? "A waiter has been notified." : "The bill request was sent to the floor.");
  };

  const currentStep = statusSteps.indexOf(orderStatus);
  const subtotal = cart.reduce((sum, entry) => sum + entry.quantity * entry.priceDzd, 0);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.16),_transparent_45%),linear-gradient(135deg,_#fff7ed_0%,_#fff_100%)] px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-orange-100 bg-white/80 p-4 shadow-sm backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">{restaurant?.name}</p>
            <h1 className="text-2xl font-semibold">Table {table.number}</h1>
            <p className="text-sm text-slate-600">{restaurant?.tagline}</p>
          </div>
          <Link href="/" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-orange-400 hover:text-orange-600">
            Back home
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Choose your dishes</p>
                <h2 className="text-xl font-semibold">Today’s menu</h2>
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{table.zone} • {table.seats} seats</div>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {menuCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${activeCategory === category.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {filteredItems.map((item) => (
                <article key={item.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                    <span className="text-sm font-semibold text-orange-600">{formatCurrency(item.priceDzd)}</span>
                  </div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Add to order
                  </button>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-slate-900 p-4 text-white shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Your order</p>
                  <h2 className="text-xl font-semibold">Cart</h2>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm">{cart.reduce((total, entry) => total + entry.quantity, 0)} items</span>
              </div>

              <div className="mt-4 space-y-3">
                {cart.length === 0 ? (
                  <p className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">Your cart is empty. Start with a starter or main.</p>
                ) : (
                  cart.map((entry) => (
                    <div key={entry.itemId} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-medium">{entry.name}</p>
                          <p className="text-sm text-slate-400">{formatCurrency(entry.priceDzd)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(entry.itemId, -1)} className="h-8 w-8 rounded-full border border-white/10 text-lg">
                            −
                          </button>
                          <span className="w-6 text-center text-sm">{entry.quantity}</span>
                          <button onClick={() => updateQuantity(entry.itemId, 1)} className="h-8 w-8 rounded-full border border-white/10 text-lg">
                            +
                          </button>
                        </div>
                      </div>
                      <textarea
                        value={entry.notes}
                        onChange={(event) => updateNote(entry.itemId, event.target.value)}
                        rows={2}
                        placeholder="Add notes for the kitchen"
                        className="mt-3 w-full rounded-xl border border-white/10 bg-slate-950/40 p-2 text-sm text-white outline-none"
                      />
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 rounded-2xl bg-white/10 p-3">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <button
                  onClick={placeOrder}
                  className="mt-3 w-full rounded-xl bg-orange-500 px-3 py-2 font-semibold text-white transition hover:bg-orange-400"
                >
                  Place order
                </button>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Order progress</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {statusSteps.map((step, index) => {
                  const isActive = index <= currentStep;
                  return (
                    <span key={step} className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${isActive ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"}`}>
                      {step}
                    </span>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button onClick={() => requestSupport("waiter")} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-orange-400 hover:text-orange-600">
                  Call waiter
                </button>
                <button onClick={() => requestSupport("bill")} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-orange-400 hover:text-orange-600">
                  Request bill
                </button>
              </div>
              {feedback ? <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-700">{feedback}</p> : null}
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
