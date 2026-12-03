
"use client";

import {
  Search,
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-[86px] items-center justify-between border-b border-[#e7edf3] bg-white/95 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Open navigation"
          className="rounded-xl p-2 text-[#023047] hover:bg-[#eaf1f7] lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <p className="text-sm font-medium text-slate-400">
            Charisma Cars / Admin
          </p>

          <h2 className="mt-1 text-lg font-bold text-[#023047] sm:text-xl">
            Management Portal
          </h2>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search */}
        <div className="hidden h-12 w-64 items-center gap-3 rounded-xl border border-[#e7edf3] bg-[#f7f9fc] px-4 lg:flex xl:w-80">
          <Search size={19} className="shrink-0 text-slate-400" />

          <input
            type="search"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />

          <span className="rounded border border-slate-200 bg-white px-2 py-1 text-xs text-slate-400">
            /
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7edf3] bg-white text-[#023047] transition hover:bg-[#eaf1f7]"
        >
          <Bell size={21} />

          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#fb8500]" />
        </button>

        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf1f7] text-base font-bold text-[#023047]">
            A
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-bold text-[#023047]">
              Administrator
            </p>

            <p className="mt-0.5 text-xs text-slate-400">
              Super Admin
            </p>
          </div>

          <ChevronDown
            size={17}
            className="hidden text-slate-400 sm:block"
          />
        </button>
      </div>
    </header>
  );
}
