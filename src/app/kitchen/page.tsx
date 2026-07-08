"use client";

import Link from "next/link";
import { useState } from "react";
import type { KitchenTicket } from "@/lib/types";
import { formatTime } from "@/lib/utils";
import { getKitchenTicketsByRestaurant } from "@/lib/services/order-service";

const columnStyles = {
  new: "border-slate-200 bg-slate-50",
  preparing: "border-amber-200 bg-amber-50",
  ready: "border-emerald-200 bg-emerald-50",
};

export default function KitchenPage() {
  const [tickets, setTickets] = useState(getKitchenTicketsByRestaurant("restaurant-flow"));

  const updateTicket = (ticketId: string, status: KitchenTicket["status"]) => {
    setTickets((current) => current.map((ticket) => (ticket.id === ticketId ? { ...ticket, status } : ticket)));
  };

  const newAndAccepted = tickets.filter((ticket) => ticket.status === "new" || ticket.status === "accepted");
  const preparing = tickets.filter((ticket) => ticket.status === "in-preparation");
  const ready = tickets.filter((ticket) => ticket.status === "ready");

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Kitchen display</p>
            <h1 className="text-2xl font-semibold">Service board</h1>
          </div>
          <Link href="/" className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-orange-400 hover:text-orange-300">
            Back home
          </Link>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <section className={`rounded-3xl border p-4 ${columnStyles.new}`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">New / Accepted</h2>
              <span className="rounded-full bg-white/70 px-3 py-1 text-sm text-slate-700">{newAndAccepted.length}</span>
            </div>
            <div className="space-y-3">
              {newAndAccepted.map((ticket) => (
                <article key={ticket.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Table {ticket.tableNumber}</p>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{formatTime(ticket.elapsedMinutes)}</span>
                  </div>
                  <ul className="mb-3 space-y-1 text-sm text-slate-700">
                    {ticket.items.map((item, index) => (
                      <li key={`${ticket.id}-${index}`}>
                        {item.quantity}x {item.name}
                        {item.note ? ` • ${item.note}` : ""}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => updateTicket(ticket.id, "accepted")} className="rounded-full bg-slate-900 px-3 py-1.5 text-sm font-medium text-white">
                      Accept order
                    </button>
                    <button onClick={() => updateTicket(ticket.id, "in-preparation")} className="rounded-full border border-amber-300 px-3 py-1.5 text-sm font-medium text-amber-700">
                      Start prep
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={`rounded-3xl border p-4 ${columnStyles.preparing}`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">In Preparation</h2>
              <span className="rounded-full bg-white/70 px-3 py-1 text-sm text-slate-700">{preparing.length}</span>
            </div>
            <div className="space-y-3">
              {preparing.map((ticket) => (
                <article key={ticket.id} className={`rounded-2xl border p-3 shadow-sm ${ticket.delayed ? "border-rose-300 bg-rose-50" : "border-amber-200 bg-white"}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Table {ticket.tableNumber}</p>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${ticket.delayed ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"}`}>
                      {ticket.delayed ? "Delayed" : "Cooking"}
                    </span>
                  </div>
                  <ul className="mb-3 space-y-1 text-sm text-slate-700">
                    {ticket.items.map((item, index) => (
                      <li key={`${ticket.id}-${index}`}>
                        {item.quantity}x {item.name}
                        {item.note ? ` • ${item.note}` : ""}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => updateTicket(ticket.id, "ready")} className="rounded-full bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white">
                    Mark as ready
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className={`rounded-3xl border p-4 ${columnStyles.ready}`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Ready</h2>
              <span className="rounded-full bg-white/70 px-3 py-1 text-sm text-slate-700">{ready.length}</span>
            </div>
            <div className="space-y-3">
              {ready.map((ticket) => (
                <article key={ticket.id} className="rounded-2xl border border-emerald-200 bg-white p-3 shadow-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Table {ticket.tableNumber}</p>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">Ready to serve</span>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-700">
                    {ticket.items.map((item, index) => (
                      <li key={`${ticket.id}-${index}`}>
                        {item.quantity}x {item.name}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
