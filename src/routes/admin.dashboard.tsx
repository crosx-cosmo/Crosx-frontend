import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PanelPageNotFound } from "@/components/dashboard/PanelState";
import { AdminGate } from "@/components/admin/AdminGate";

export const Route = createFileRoute("/admin/dashboard")({
  ssr: false,
  component: AdminLayout,
  notFoundComponent: () => <PanelPageNotFound home="/admin/dashboard" />,
});

function AdminLayout() {
  return (
    <AdminGate>
      <Outlet />
    </AdminGate>
  );
}
