export const dynamic = "force-dynamic";

import CaseStudiesHero from "@/components/Pages/Results/CaseStudies/CaseStudiesHero";
import CaseStudies from "@/components/Pages/Results/CaseStudies/CaseStudies";
import StartYourJourney from "@/components/Pages/Results/StartYourJourney/StartYourJourney";

export const metadata = {
  title: "Case Studies | Brand 360° Performance Marketing Agency",
  description:
    "Explore our real-world success stories. See how Brand 360 Degree delivers measurable growth through data-driven digital marketing strategies.",
};

export default function CaseStudiesPage() {
  return (
    <main>
      <CaseStudiesHero />
      <CaseStudies limit={0} />
      <StartYourJourney />
    </main>
  );
}
