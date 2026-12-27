import { dashboardHead } from "@/components/dashboard/head";
import { createFileRoute } from "@tanstack/react-router";
import { NotFoundExperience } from "@/components/notfound/NotFoundExperience";

export const Route = createFileRoute("/influencer/dashboard")({
  ssr: false,
  component: NotFoundExperience,
  head: () => dashboardHead("Influencer workspace unavailable — CrosX", "This CrosX influencer workspace is not currently available."),
});
