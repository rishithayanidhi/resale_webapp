"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CarFront,
  PlusCircle,
  MessageSquare,
  CalendarDays,
  ClipboardList,
  ChevronLeft,
  LogOut,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      {
        name: "Vehicle Inventory",
        href: "/admin/cars",
        icon: CarFront,
      },
      {
        name: "Add New Vehicle",
        href: "/admin/cars/new",
        icon: PlusCircle,
      },
      {
        name: "Customer Enquiries",
        href: "/admin/enquiries",
        icon: MessageSquare,
      },
      {
        name: "Test Drive Requests",
        href: "/admin/test-drives",
        icon: CalendarDays,
      },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      {
        name: "Audit Logs",
        href: "/admin/audit-logs",
        icon: ClipboardList,
      },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col bg-[#023047] px-6 py-7 text-white">
      {/* Brand */}
      <div className="mb-12 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#219ebc] shadow-lg shadow-black/20">
            <CarFront size={27} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide">CHARISMA</h1>
            <p className="mt-0.5 text-xs font-bold tracking-[3px] text-[#8ecae6]">
              CARS ADMIN
            </p>
          </div>
        </Link>

        <button
          type="button"
          aria-label="Collapse sidebar"
          className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft size={19} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-9">
        {navigation.map((section) => (
          <div key={section.label}>
            <p className="mb-4 px-3 text-xs font-bold tracking-[2px] text-[#8ecae6]/70">
              {section.label}
            </p>

            <div className="space-y-2">
              {section.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[#219ebc] text-white shadow-lg shadow-black/15"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={active ? 2.4 : 1.9}
                      className={active ? "text-white" : "text-[#8ecae6]"}
                    />

                    <span>{item.name}</span>

                    {active && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Compact Workspace card */}
      <div className="mb-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ffb703] text-[#023047]">
          <Sparkles size={17} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            Charisma Workspace
          </p>
          <p className="mt-0.5 truncate text-xs text-white/50">
            Dealership management
          </p>
        </div>
      </div>

      {/* Administrator profile */}
      <div className="flex items-center gap-3 border-t border-white/10 pt-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8ecae6] text-base font-bold text-[#023047]">
          A
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">Administrator</p>
          <p className="mt-1 text-xs text-white/50">Admin account</p>
        </div>

        <button
          type="button"
          aria-label="Sign out"
          className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut size={19} />
        </button>
      </div>
    </aside>
  );
}
