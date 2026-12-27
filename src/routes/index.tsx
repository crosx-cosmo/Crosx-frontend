import { publicHead, publicUrl } from "@/lib/seo";
import { SOCIAL_LINKS } from "@/lib/social-links";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip, LiveMetrics } from "@/components/sections/TrustAndMetrics";
import { Services, Industries } from "@/components/sections/Services";
import { WhyCrosX, Features } from "@/components/sections/WhyAndFeatures";
import { Process, CaseStudies } from "@/components/sections/ProcessAndCases";
import { Testimonials, Awards } from "@/components/sections/TestimonialsAndAwards";
import { Team, Faq, CallToAction } from "@/components/sections/TeamFaqCta";
import {
  ScrollProgress,
  BackToTop,
  CursorSpotlight,
  LoadingScreen,
} from "@/components/ui-kit/Chrome";

const TITLE = "CrosX — Performance Advertising & Marketing Agency";
const DESCRIPTION =
  "CrosX drives brand growth through performance marketing, media buying and analytics. Acquire users and scale campaigns with data-led strategy.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    ...publicHead(TITLE, DESCRIPTION, "/"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${publicUrl("/")}#organization`,
          url: publicUrl("/"),
          name: "CrosX",
          sameAs: SOCIAL_LINKS.filter((link) => link.platform === "linkedin" || link.platform === "facebook").map((link) => link.url),
          description: DESCRIPTION,
          email: "contact@crosx.in",
          slogan: "Advertising & Marketing Agency",
          areaServed: "Worldwide",
          founder: [
            { "@type": "Person", name: "Santanu Patra", jobTitle: "Founder" },
            { "@type": "Person", name: "Amal Pradhan", jobTitle: "Co-Founder" },
          ],
          serviceType: [
            "Performance Marketing",
            "Media Buying",
            "Lead Generation",
            "Marketing Analytics",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <LoadingScreen />
      <ScrollProgress />
      <CursorSpotlight />
      <SiteHeader />
      <main className="relative z-10">
        <Hero />
        <TrustStrip />
        <LiveMetrics />
        <Services />
        <Industries />
        <WhyCrosX />
        <Features />
        <Process />
        <CaseStudies />
        <Testimonials />
        <Awards />
        <Team />
        <Faq />
        <CallToAction />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
