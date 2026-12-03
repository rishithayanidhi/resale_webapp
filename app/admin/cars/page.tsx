
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  SlidersHorizontal,
  CarFront,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Fuel,
  Gauge,
  CalendarDays,
  X,
} from "lucide-react";

type VehicleStatus = "AVAILABLE" | "RESERVED" | "SOLD";

type Vehicle = {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  fuel: string;
  transmission: string;
  kilometers: string;
  price: number;
  status: VehicleStatus;
  image: string;
};

const initialVehicles: Vehicle[] = [
  {
    id: 1,
    name: "Audi Q3 S Line",
    brand: "Audi",
    model: "Q3",
    year: 2023,
    fuel: "Petrol",
    transmission: "Automatic",
    kilometers: "18,500 km",
    price: 3850000,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=700&q=85",
  },
  {
    id: 2,
    name: "BMW X5 xDrive",
    brand: "BMW",
    model: "X5",
    year: 2022,
    fuel: "Diesel",
    transmission: "Automatic",
    kilometers: "24,000 km",
    price: 7200000,
    status: "RESERVED",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700&q=85",
  },
  {
    id: 3,
    name: "Range Rover Evoque",
    brand: "Land Rover",
    model: "Evoque",
    year: 2021,
    fuel: "Diesel",
    transmission: "Automatic",
    kilometers: "31,000 km",
    price: 4990000,
    status: "SOLD",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=700&q=85",
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    brand: "Mercedes-Benz",
    model: "C-Class",
    year: 2023,
    fuel: "Petrol",
    transmission: "Automatic",
    kilometers: "12,000 km",
    price: 5650000,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700&q=85",
  },
  {
    id: 5,
    name: "Porsche Macan",
    brand: "Porsche",
    model: "Macan",
    year: 2022,
    fuel: "Petrol",
    transmission: "Automatic",
    kilometers: "16,000 km",
    price: 8350000,
    status: "AVAILABLE",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=85",
  },
  {
    id: 6,
    name: "Toyota Fortuner",
    brand: "Toyota",
    model: "Fortuner",
    year: 2021,
    fuel: "Diesel",
    transmission: "Automatic",
    kilometers: "42,000 km",
    price: 3450000,
    status: "RESERVED",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700&q=85",
  },
];

const statusStyles: Record<VehicleStatus, string> = {
  AVAILABLE: "bg-[#eaf7ef] text-[#16a34a]",
  RESERVED: "bg-[#fff6dc] text-[#a97800]",
  SOLD: "bg-[#fef0f0] text-[#dc2626]",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function StatusBadge({ status }: { status: VehicleStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[status]}`}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default function VehicleInventoryPage() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("newest");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.name.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.brand.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || vehicle.status === statusFilter;

      const matchesBrand =
        brandFilter === "ALL" || vehicle.brand === brandFilter;

      return matchesSearch && matchesStatus && matchesBrand;
    });

    result = [...result].sort((a, b) => {
      if (sortOrder === "price-low") return a.price - b.price;
      if (sortOrder === "price-high") return b.price - a.price;
      if (sortOrder === "oldest") return a.year - b.year;
      return b.year - a.year;
    });

    return result;
  }, [vehicles, search, statusFilter, brandFilter, sortOrder]);

  const counts = {
    total: vehicles.length,
    available: vehicles.filter((v) => v.status === "AVAILABLE").length,
    reserved: vehicles.filter((v) => v.status === "RESERVED").length,
    sold: vehicles.filter((v) => v.status === "SOLD").length,
  };

  function updateStatus(id: number, status: VehicleStatus) {
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle.id === id ? { ...vehicle, status } : vehicle
      )
    );
    setOpenMenu(null);
  }

  function deleteVehicle() {
    if (deleteTarget === null) return;

    setVehicles((current) =>
      current.filter((vehicle) => vehicle.id !== deleteTarget)
    );

    setDeleteTarget(null);
    setOpenMenu(null);
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[2px] text-[#219ebc]">
            DEALERSHIP MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#023047] sm:text-4xl">
            Vehicle Inventory
          </h1>

          <p className="mt-2 text-base text-slate-500">
            Manage, monitor and organize all your dealership vehicles.
          </p>
        </div>

        <Link
          href="/admin/cars/new"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[#219ebc] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#219ebc]/20 transition hover:-translate-y-0.5 hover:bg-[#1786a3]"
        >
          <Plus size={21} />
          Add New Vehicle
        </Link>
      </section>

      {/* Inventory summary */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Vehicles"
          value={counts.total}
          description="All listed vehicles"
          icon={<CarFront size={23} />}
          iconColor="bg-[#eaf4fb] text-[#219ebc]"
        />

        <SummaryCard
          title="Available"
          value={counts.available}
          description="Ready for customers"
          icon={<CarFront size={23} />}
          iconColor="bg-[#eaf7ef] text-[#16a34a]"
        />

        <SummaryCard
          title="Reserved"
          value={counts.reserved}
          description="Awaiting confirmation"
          icon={<CalendarDays size={23} />}
          iconColor="bg-[#fff6dc] text-[#b88913]"
        />

        <SummaryCard
          title="Sold"
          value={counts.sold}
          description="Completed sales"
          icon={<Gauge size={23} />}
          iconColor="bg-[#fef0f0] text-[#dc2626]"
        />
      </section>

      {/* Inventory table */}
      <section className="overflow-visible rounded-2xl border border-[#e7edf3] bg-white shadow-[0_4px_24px_rgba(2,48,71,0.04)]">
        {/* Table heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:px-7">
          <div>
            <h2 className="text-xl font-bold text-[#023047] sm:text-2xl">
              All Vehicles
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Browse and manage your vehicle collection.
            </p>
          </div>

          <span className="w-fit rounded-lg bg-[#eaf4fb] px-4 py-2 text-sm font-bold text-[#219ebc]">
            {filteredVehicles.length} vehicles displayed
          </span>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:px-7">
          <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#e4ebf1] bg-[#f8fafc] px-4 transition focus-within:border-[#219ebc] focus-within:bg-white">
            <Search size={20} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by vehicle, brand or model..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="text-slate-400 hover:text-[#023047]"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex h-12 items-center gap-2 rounded-xl border border-[#e4ebf1] px-3">
              <SlidersHorizontal size={17} className="text-[#219ebc]" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#023047] outline-none"
              >
                <option value="ALL">All Status</option>
                <option value="AVAILABLE">Available</option>
                <option value="RESERVED">Reserved</option>
                <option value="SOLD">Sold</option>
              </select>
            </div>

            <div className="flex h-12 items-center gap-2 rounded-xl border border-[#e4ebf1] px-3">
              <CarFront size={17} className="text-[#219ebc]" />

              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="max-w-[140px] bg-transparent text-sm font-semibold text-[#023047] outline-none"
              >
                <option value="ALL">All Brands</option>
                <option value="Audi">Audi</option>
                <option value="BMW">BMW</option>
                <option value="Land Rover">Land Rover</option>
                <option value="Mercedes-Benz">Mercedes-Benz</option>
                <option value="Porsche">Porsche</option>
                <option value="Toyota">Toyota</option>
              </select>
            </div>

            <div className="flex h-12 items-center gap-2 rounded-xl border border-[#e4ebf1] px-3">
              <ArrowUpDown size={17} className="text-[#219ebc]" />

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#023047] outline-none"
              >
                <option value="newest">Newest year</option>
                <option value="oldest">Oldest year</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-[#f8fafc] text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="px-7 py-5">Vehicle</th>
                <th className="px-5 py-5">Specifications</th>
                <th className="px-5 py-5">Price</th>
                <th className="px-5 py-5">Status</th>
                <th className="px-5 py-5">Year</th>
                <th className="px-7 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredVehicles.map((vehicle) => (
                <tr
                  key={vehicle.id}
                  className="transition hover:bg-[#f8fbfd]"
                >
                  {/* Vehicle */}
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="h-[68px] w-[100px] shrink-0 rounded-xl bg-cover bg-center"
                        style={{
                          backgroundImage: `url("${vehicle.image}")`,
                        }}
                      />

                      <div>
                        <p className="text-base font-bold text-[#023047]">
                          {vehicle.name}
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          {vehicle.brand}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          ID: CC-{String(vehicle.id).padStart(4, "0")}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Specifications */}
                  <td className="px-5 py-5">
                    <div className="space-y-2">
                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        <Fuel size={15} className="text-[#219ebc]" />
                        {vehicle.fuel}
                      </p>

                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        <Gauge size={15} className="text-[#219ebc]" />
                        {vehicle.transmission}
                      </p>

                      <p className="text-xs text-slate-400">
                        {vehicle.kilometers}
                      </p>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-5">
                    <p className="whitespace-nowrap text-base font-bold text-[#023047]">
                      {formatPrice(vehicle.price)}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-5">
                    <StatusBadge status={vehicle.status} />
                  </td>

                  {/* Year */}
                  <td className="px-5 py-5">
                    <span className="text-sm font-semibold text-slate-600">
                      {vehicle.year}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="relative px-7 py-5 text-right">
                    <button
                      type="button"
                      aria-label={`Actions for ${vehicle.name}`}
                      onClick={() =>
                        setOpenMenu(
                          openMenu === vehicle.id ? null : vehicle.id
                        )
                      }
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-[#eaf4fb] hover:text-[#023047]"
                    >
                      <MoreHorizontal size={21} />
                    </button>

                    {openMenu === vehicle.id && (
                      <div className="absolute right-8 top-16 z-20 w-52 rounded-xl border border-slate-100 bg-white p-2 text-left shadow-xl">
                        <button
                          type="button"
                          onClick={() => setOpenMenu(null)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={17} />
                          View vehicle
                        </button>

                        <Link
                          href={`/admin/cars/${vehicle.id}/edit`}
                          onClick={() => setOpenMenu(null)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                        >
                          <Pencil size={17} />
                          Edit vehicle
                        </Link>

                        <div className="my-1 border-t border-slate-100" />

                        <p className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                          Update status
                        </p>

                        {(["AVAILABLE", "RESERVED", "SOLD"] as const).map(
                          (status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() =>
                                updateStatus(vehicle.id, status)
                              }
                              className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                            >
                              {status}
                            </button>
                          )
                        )}

                        <div className="my-1 border-t border-slate-100" />

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteTarget(vehicle.id);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                          Delete vehicle
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf4fb] text-[#219ebc]">
                      <CarFront size={27} />
                    </div>

                    <p className="mt-4 text-lg font-bold text-[#023047]">
                      No vehicles found
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setStatusFilter("ALL");
                        setBrandFilter("ALL");
                      }}
                      className="mt-4 text-sm font-bold text-[#219ebc] hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:px-7">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-[#023047]">
              {filteredVehicles.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#023047]">
              {vehicles.length}
            </span>{" "}
            vehicles
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-300"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#219ebc] text-sm font-bold text-white">
              1
            </span>

            <button
              type="button"
              disabled
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Delete confirmation */}
      {deleteTarget !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#023047]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#023047]">
              Delete this vehicle?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will remove the vehicle from this demo inventory.
              This action cannot be undone here.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={deleteVehicle}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Delete Vehicle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon,
  iconColor,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e9eef4] bg-white p-6 shadow-[0_4px_20px_rgba(2,48,71,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconColor}`}
        >
          {icon}
        </div>
      </div>
{/* 
      <p className="mt-5 text-base font-semibold text-slate-500">
        {title}
      </p> */}

      <p className="mt-1 text-4xl font-extrabold text-[#023047]">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>
    </div>
  );
}
