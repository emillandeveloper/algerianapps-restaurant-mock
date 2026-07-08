import Link from "next/link";

const demos = [
  { href: "/table/8", title: "Customer Table Demo", description: "Scan, browse, order, and follow progress in a polished QR ordering flow." },
  { href: "/waiter", title: "Waiter Dashboard", description: "Serve ready dishes and manage floor requests with clear status updates." },
  { href: "/kitchen", title: "Kitchen Screen", description: "Move orders through the service cycle with a fast operational board." },
  { href: "/manager", title: "Manager Dashboard", description: "Review revenue, service pace, and operational bottlenecks at a glance." },
  { href: "/admin", title: "Admin Backoffice", description: "Configure menu items, tables, QR codes, branding, and staff settings." },
];

const pricing = [
  { plan: "Essential", price: "€29/month", detail: "For cafés and compact dining rooms." },
  { plan: "Pro", price: "€79/month", detail: "Built for multi-zone restaurants and weekend peaks." },
  { plan: "Premium", price: "€149/month", detail: "Advanced insights for multi-location operators." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_35%),linear-gradient(135deg,_#fff7ed_0%,_#fff_100%)] px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="overflow-hidden rounded-[2rem] border border-orange-100 bg-white/80 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.3)] backdrop-blur">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">RestaurantFlow</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
                QR ordering, kitchen coordination, waiter requests, and restaurant analytics in one simple SaaS for Algerian restaurants.
              </h1>
              <p className="mt-4 max-w-xl text-lg text-slate-600">
                A polished demo that shows how a restaurant service cycle can feel fast, organized, and modern from the table to the manager’s screen.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/table/8" className="rounded-full bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700">
                  Open customer demo
                </Link>
                <Link href="/manager" className="rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600">
                  Explore analytics
                </Link>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Live demo flow</p>
              <div className="mt-5 space-y-3">
                {[
                  { label: "Customer scans QR", value: "Table 8 opens instantly" },
                  { label: "Kitchen receives order", value: "Tickets move through prep stages" },
                  { label: "Waiter serves", value: "Ready dishes and requests are managed" },
                  { label: "Manager reviews", value: "Traffic and revenue trends stay visible" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {demos.map((demo) => (
            <Link key={demo.href} href={demo.href} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">Demo</p>
              <h2 className="mt-2 text-xl font-semibold">{demo.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{demo.description}</p>
            </Link>
          ))}
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Pricing preview</p>
              <h2 className="text-2xl font-semibold">Simple plans for growing restaurants</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {pricing.map((tier) => (
              <div key={tier.plan} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                <p className="text-lg font-semibold">{tier.plan}</p>
                <p className="mt-2 text-3xl font-semibold">{tier.price}</p>
                <p className="mt-2 text-sm text-slate-600">{tier.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
