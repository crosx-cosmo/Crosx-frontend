import { dashboardHead } from "@/components/dashboard/head";
import { createFileRoute } from "@tanstack/react-router";
import { NotFoundExperience } from "@/components/notfound/NotFoundExperience";

export const Route = createFileRoute("/advertiser/dashboard")({
  ssr: false,
  component: NotFoundExperience,
  head: () => dashboardHead("Advertiser workspace unavailable — CrosX", "This CrosX advertiser workspace is not currently available."),
});
