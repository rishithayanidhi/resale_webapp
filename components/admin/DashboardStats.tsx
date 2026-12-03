
import {
  CarFront,
  CheckCircle2,
  MessageSquare,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

type DashboardStatsValues = {
  cars: number;
  available: number;
  enquiries: number;
  testDrives: number;
};

export function DashboardStats({
  stats,
}: {
  stats: DashboardStatsValues;
}) {
  const cards = [
    {
      title: "Total Vehicles",
      value: stats.cars,
      subtitle: "Across all inventory",
      icon: CarFront,
      iconBg: "bg-[#eaf4fb]",
      iconColor: "text-[#219ebc]",
      trend: "+12%",
    },
    {
      title: "Available Stock",
      value: stats.available,
      subtitle: "Ready for customers",
      icon: CheckCircle2,
      iconBg: "bg-[#eaf7ef]",
      iconColor: "text-[#16a34a]",
      trend: "Live stock",
    },
    {
      title: "New Enquiries",
      value: stats.enquiries,
      subtitle: "Customer leads received",
      icon: MessageSquare,
      iconBg: "bg-[#fff5dc]",
      iconColor: "text-[#d99a00]",
      trend: "+8%",
    },
    {
      title: "Test Drives",
      value: stats.testDrives,
      subtitle: "Requests to follow up",
      icon: CalendarDays,
      iconBg: "bg-[#fff0e5]",
      iconColor: "text-[#fb8500]",
      trend: "This month",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="group rounded-2xl border border-[#e9eef4] bg-white p-6 shadow-[0_4px_20px_rgba(2,48,71,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(2,48,71,0.08)]"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-13 w-13 items-center justify-center rounded-xl ${card.iconBg}`}
              >
                <Icon size={24} className={card.iconColor} />
              </div>

              <span className="flex items-center gap-1.5 rounded-full bg-[#f4f8fb] px-3 py-2 text-xs font-bold text-[#219ebc]">
                <TrendingUp size={14} />
                {card.trend}
              </span>
            </div>

            <p className="mt-6 text-base font-semibold text-slate-500">
              {card.title}
            </p>

            <p className="mt-2 text-[40px] font-extrabold leading-tight tracking-tight text-[#023047]">
              {card.value}
            </p>

            <p className="mt-2 text-sm text-slate-400">
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
}
