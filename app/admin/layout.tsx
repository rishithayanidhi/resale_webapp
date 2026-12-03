
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#f5f8fb] text-[#023047]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="hidden shrink-0 lg:block">
          <AdminSidebar />
        </div>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <AdminHeader />

          <main className="mx-auto w-full max-w-[1700px] p-5 sm:p-7 lg:p-9">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
