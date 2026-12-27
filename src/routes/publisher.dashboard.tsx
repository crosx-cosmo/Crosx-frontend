import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PanelPageNotFound } from "@/components/dashboard/PanelState";
import { DashboardGate } from "@/components/dashboard/DashboardGate";

export const Route = createFileRoute("/publisher/dashboard")({
  ssr: false,
  component: DashboardLayout,
  notFoundComponent: () => <PanelPageNotFound home="/publisher/dashboard" />,
});

function DashboardLayout() {
  return (
    <DashboardGate>
      <Outlet />
    </DashboardGate>
  );
}
