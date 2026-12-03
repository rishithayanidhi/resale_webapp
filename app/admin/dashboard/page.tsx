
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  CarFront,
  MessageSquare,
  CalendarDays,
  Clock3,
  MoreHorizontal,
  Eye,
  CalendarCheck,
} from "lucide-react";

import { DashboardStats } from "@/components/admin/DashboardStats";

const stats = {
  cars: 48,
  available: 36,
  enquiries: 18,
  testDrives: 7,
};

const vehicles = [
  {
    name: "Audi Q3 S Line",
    details: "2023 • Petrol • Automatic",
    price: "₹38,50,000",
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=85",
  },
  {
    name: "BMW X5 xDrive",
    details: "2022 • Diesel • Automatic",
    price: "₹72,00,000",
    status: "RESERVED",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=85",
  },
  {
    name: "Range Rover Evoque",
    details: "2021 • Diesel • Automatic",
    price: "₹49,90,000",
    status: "SOLD",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=85",
  },
];

const activities = [
  {
    icon: MessageSquare,
    color: "bg-[#eaf4fb] text-[#219ebc]",
    title: "New customer enquiry",
    description: "A customer enquired about Audi Q3 S Line.",
    time: "10 minutes ago",
  },
  {
    icon: CalendarDays,
    color: "bg-[#fff0e5] text-[#fb8500]",
    title: "Test drive requested",
    description: "BMW X5 test drive request received.",
    time: "35 minutes ago",
  },
  {
    icon: CarFront,
    color: "bg-[#eaf7ef] text-[#16a34a]",
    title: "Vehicle added",
    description: "New vehicle added to inventory.",
    time: "2 hours ago",
  },
];

const salesData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 42 },
  { month: "Apr", value: 70 },
  { month: "May", value: 58 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 65 },
  { month: "Aug", value: 95 },
  { month: "Sep", value: 72 },
  { month: "Oct", value: 80 },
  { month: "Nov", value: 62 },
  { month: "Dec", value: 90 },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    AVAILABLE: "bg-[#eaf7ef] text-[#16a34a]",
    RESERVED: "bg-[#fff6dc] text-[#a97800]",
    SOLD: "bg-[#fef0f0] text-[#dc2626]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold tracking-wide ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-9">
      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-[28px] bg-[#023047] p-7 text-white shadow-lg shadow-[#023047]/10 sm:p-9 lg:p-10">
        <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-[#219ebc]/20" />

        <div className="absolute -bottom-32 right-48 h-64 w-64 rounded-full bg-[#219ebc]/15 blur-2xl" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-[#8ecae6]">
              <span className="h-2 w-2 rounded-full bg-[#ffb703]" />
              DEALERSHIP OVERVIEW
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
              Welcome back, Administrator
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
              Here's what's happening with your dealership today.
              Manage inventory, follow up with customers and track
              your business performance.
            </p>
          </div>

          <Link
            href="/admin/cars/new"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#ffb703] px-6 py-4 text-base font-bold text-[#023047] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#ffc62e]"
          >
            <Plus size={21} />
            Add New Vehicle
          </Link>
        </div>
      </section>

      {/* Dashboard heading */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[2px] text-[#219ebc]">
            Performance snapshot
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#023047] sm:text-3xl">
            Business Overview
          </h2>

          <p className="mt-2 text-base text-slate-400">
            Monitor your dealership's key activities.
          </p>
        </div>

        <p className="text-sm font-medium text-slate-400">
          Demo dashboard data
        </p>
      </section>

      {/* Statistics */}
      <DashboardStats stats={stats} />

      {/* Analytics */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Sales performance */}
        <div className="rounded-2xl border border-[#e9eef4] bg-white p-6 shadow-[0_4px_20px_rgba(2,48,71,0.035)] sm:p-7 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#023047]">
                Sales Performance
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Monthly vehicle sales overview
              </p>
            </div>

            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500"
            >
              This year
            </button>
          </div>

          <div className="mt-7 flex items-end gap-3">
            <p className="text-4xl font-extrabold text-[#023047]">
              ₹2.84 Cr
            </p>

            <span className="mb-1 flex items-center gap-1 text-sm font-bold text-[#16a34a]">
              <ArrowUpRight size={17} />
              12.8%
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Illustrative sales value
          </p>

          <div className="mt-9 flex h-52 items-end gap-2 sm:gap-4">
            {salesData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#219ebc] to-[#8ecae6] transition-all duration-300 hover:from-[#023047] hover:to-[#219ebc]"
                  style={{ height: `${item.value}%` }}
                  title={`${item.month}: ${item.value}`}
                />

                <span className="text-xs font-medium text-slate-400">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory health */}
        <div className="rounded-2xl border border-[#e9eef4] bg-white p-6 shadow-[0_4px_20px_rgba(2,48,71,0.035)] sm:p-7">
          <h3 className="text-xl font-bold text-[#023047]">
            Inventory Health
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Current vehicle distribution
          </p>

          <div className="my-9 flex justify-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#16a34a 0% 75%, #ffb703 75% 87.5%, #dc2626 87.5% 100%)",
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-4xl font-extrabold text-[#023047]">
                  48
                </span>

                <span className="mt-1 text-sm text-slate-400">
                  Total cars
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-3 text-slate-500">
                <span className="h-3 w-3 rounded-full bg-[#16a34a]" />
                Available
              </span>

              <span className="font-bold text-[#023047]">36</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-3 text-slate-500">
                <span className="h-3 w-3 rounded-full bg-[#ffb703]" />
                Reserved
              </span>

              <span className="font-bold text-[#023047]">6</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-3 text-slate-500">
                <span className="h-3 w-3 rounded-full bg-[#dc2626]" />
                Sold
              </span>

              <span className="font-bold text-[#023047]">6</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent inventory and activity */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent vehicles */}
        <div className="overflow-hidden rounded-2xl border border-[#e9eef4] bg-white shadow-[0_4px_20px_rgba(2,48,71,0.035)] xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-6 sm:px-7">
            <div>
              <h3 className="text-xl font-bold text-[#023047]">
                Recent Vehicles
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Latest inventory updates
              </p>
            </div>

            <Link
              href="/admin/cars"
              className="flex items-center gap-2 text-sm font-bold text-[#219ebc] transition hover:text-[#023047]"
            >
              View all
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.name}
                className="flex items-center gap-4 p-5 transition hover:bg-[#f8fbfd] sm:px-7"
              >
                <div
                  className="h-16 w-24 shrink-0 rounded-xl bg-cover bg-center sm:h-[76px] sm:w-32"
                  style={{
                    backgroundImage: `url("${vehicle.image}")`,
                  }}
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-bold text-[#023047] sm:text-lg">
                    {vehicle.name}
                  </p>

                  <p className="mt-1 truncate text-sm text-slate-400">
                    {vehicle.details}
                  </p>

                  <p className="mt-2 text-base font-bold text-[#219ebc]">
                    {vehicle.price}
                  </p>
                </div>

                <div className="hidden sm:block">
                  <StatusBadge status={vehicle.status} />
                </div>

                <button
                  type="button"
                  aria-label={`More options for ${vehicle.name}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
                >
                  <MoreHorizontal size={21} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-2xl border border-[#e9eef4] bg-white p-6 shadow-[0_4px_20px_rgba(2,48,71,0.035)] sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#023047]">
                Recent Activity
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Latest dealership updates
              </p>
            </div>

            <Clock3 size={21} className="text-[#219ebc]" />
          </div>

          <div className="mt-8 space-y-7">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#023047]">
                      {activity.title}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-xs font-medium text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/admin/enquiries"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-[#dcebf2] py-3.5 text-sm font-bold text-[#219ebc] transition hover:bg-[#eaf4fb]"
          >
            Manage enquiries
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <h3 className="mb-5 text-xl font-bold text-[#023047]">
          Quick Actions
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Link
            href="/admin/cars"
            className="flex items-center justify-between rounded-2xl border border-[#e9eef4] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              <p className="text-base font-bold text-[#023047]">
                Manage Inventory
              </p>

              <p className="mt-2 text-sm text-slate-400">
                View and update vehicles
              </p>
            </div>

            <Eye size={23} className="text-[#219ebc]" />
          </Link>

          <Link
            href="/admin/enquiries"
            className="flex items-center justify-between rounded-2xl border border-[#e9eef4] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              <p className="text-base font-bold text-[#023047]">
                Customer Enquiries
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Follow up with customers
              </p>
            </div>

            <MessageSquare size={23} className="text-[#219ebc]" />
          </Link>

          <Link
            href="/admin/test-drives"
            className="flex items-center justify-between rounded-2xl border border-[#e9eef4] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              <p className="text-base font-bold text-[#023047]">
                Test Drive Pipeline
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Manage upcoming requests
              </p>
            </div>

            <CalendarCheck size={23} className="text-[#219ebc]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
