import Link from "next/link";
import {
  getBottlenecksByRestaurant,
  getManagerMetricsByRestaurant,
  getOrderStatusDistributionByRestaurant,
  getPeakHoursByRestaurant,
  getRevenueByHourByRestaurant,
  getStaffMetricsByRestaurant,
  getTopSellingDishesByRestaurant,
} from "@/lib/services/metrics-service";

export default function ManagerPage() {
  const managerMetrics = getManagerMetricsByRestaurant("restaurant-flow");
  const peakHours = getPeakHoursByRestaurant("restaurant-flow");
  const revenueByHour = getRevenueByHourByRestaurant("restaurant-flow");
  const orderStatusDistribution = getOrderStatusDistributionByRestaurant("restaurant-flow");
  const topSellingDishes = getTopSellingDishesByRestaurant("restaurant-flow");
  const bottlenecks = getBottlenecksByRestaurant("restaurant-flow");
  const staffMetrics = getStaffMetricsByRestaurant("restaurant-flow");
  const maxPeakHour = Math.max(...peakHours.map((hour) => hour.value));
  const maxRevenue = Math.max(...revenueByHour.map((entry) => entry.value));

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Manager dashboard</p>
            <h1 className="text-2xl font-semibold">Performance overview</h1>
          </div>
          <Link href="/" className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300">
            Back home
          </Link>
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {managerMetrics.map((metric) => (
            <article key={metric.label} className="rounded-3xl border border-white/10 bg-white/10 p-4 shadow-sm backdrop-blur">
              <p className="text-sm text-slate-300">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-1 text-sm text-slate-400">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Peak hours</h2>
                <span className="text-sm text-slate-400">Service demand</span>
              </div>
              <div className="flex items-end gap-3">
                {peakHours.map((hour) => (
                  <div key={hour.label} className="flex flex-1 flex-col items-center gap-2">
                    <div className="w-full rounded-t-2xl bg-gradient-to-t from-amber-500 to-orange-400" style={{ height: `${(hour.value / maxPeakHour) * 120}px` }} />
                    <span className="text-xs text-slate-400">{hour.label}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Revenue by hour</h2>
                <span className="text-sm text-slate-400">Estimated cashflow</span>
              </div>
              <div className="space-y-3">
                {revenueByHour.map((entry) => (
                  <div key={entry.label}>
                    <div className="mb-1 flex justify-between text-sm text-slate-400">
                      <span>{entry.label}</span>
                      <span>{entry.value.toLocaleString()} DZD</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${(entry.value / maxRevenue) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="space-y-6">
            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
              <h2 className="text-lg font-semibold">Order status distribution</h2>
              <div className="mt-4 space-y-3">
                {orderStatusDistribution.map((entry) => (
                  <div key={entry.label}>
                    <div className="mb-1 flex justify-between text-sm text-slate-300">
                      <span>{entry.label}</span>
                      <span>{entry.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className="h-2 rounded-full bg-sky-500" style={{ width: `${entry.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
              <h2 className="text-lg font-semibold">Top-selling dishes</h2>
              <ul className="mt-4 space-y-3">
                {topSellingDishes.map((dish) => (
                  <li key={dish.name} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-300">
                    <span>{dish.name}</span>
                    <span className="font-semibold text-white">{dish.value} orders</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
            <h2 className="text-lg font-semibold">Bottlenecks</h2>
            <ul className="mt-4 space-y-3">
              {bottlenecks.map((item) => (
                <li key={item} className="rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-200">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-sm">
            <h2 className="text-lg font-semibold">Staff metrics</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {staffMetrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl bg-white/5 p-3">
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{metric.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{metric.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
