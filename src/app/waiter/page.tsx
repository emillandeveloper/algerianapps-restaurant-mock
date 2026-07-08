"use client";

import Link from "next/link";
import { useState } from "react";
import { formatTime } from "@/lib/utils";
import { getCustomerRequestsByRestaurant, getOrdersByRestaurant } from "@/lib/services/order-service";

export default function WaiterPage() {
  const [orders, setOrders] = useState(getOrdersByRestaurant("restaurant-flow"));
  const [requests, setRequests] = useState(getCustomerRequestsByRestaurant("restaurant-flow"));

  const markServed = (orderId: string) => {
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status: "served" } : order)));
  };

  const completeTable = (orderId: string) => {
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status: "completed" } : order)));
  };

  const acknowledgeRequest = (requestId: string) => {
    setRequests((current) => current.map((request) => (request.id === requestId ? { ...request, status: "acknowledged" } : request)));
  };

  const activeOrders = orders.filter((order) => order.status !== "completed");
  const readyOrders = orders.filter((order) => order.status === "ready");

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">Waiter console</p>
            <h1 className="text-2xl font-semibold">Table and request management</h1>
          </div>
          <Link href="/" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-orange-400 hover:text-orange-600">
            Back home
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Active tables</p>
                <h2 className="text-xl font-semibold">Ready to serve</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">{readyOrders.length} ready</span>
            </div>
            <div className="space-y-3">
              {activeOrders.map((order) => (
                <article key={order.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold">Table {order.tableNumber}</p>
                      <p className="text-sm text-slate-500">{formatTime(order.elapsedMinutes)} since sent</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${order.status === "ready" ? "bg-emerald-100 text-emerald-700" : order.status === "served" ? "bg-slate-100 text-slate-600" : "bg-amber-100 text-amber-700"}`}>
                      {order.status}
                    </span>
                  </div>
                  <ul className="mb-3 space-y-1 text-sm text-slate-700">
                    {order.items.map((item) => (
                      <li key={item.itemId}>
                        {item.quantity}x {item.name} • {item.notes || "No extra notes"}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => markServed(order.id)} className="rounded-full bg-slate-900 px-3 py-2 text-sm font-medium text-white">
                      Mark as served
                    </button>
                    <button onClick={() => completeTable(order.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                      Complete table
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Customer requests</p>
              <h2 className="text-xl font-semibold">Live floor requests</h2>
            </div>
            <div className="space-y-3">
              {requests.map((request) => (
                <article key={request.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">Table {request.tableNumber}</p>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${request.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                      {request.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{request.message}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{request.type.replace("-", " ")} • {formatTime(request.elapsedMinutes)}</p>
                  <button onClick={() => acknowledgeRequest(request.id)} className="mt-3 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                    Acknowledge request
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
