export const dynamic = "force-dynamic";

import ResultsHero from "@/components/Pages/Results/ResultsHero/ResultsHero";
import CaseStudies from "@/components/Pages/Results/CaseStudies/CaseStudies";
import ClientTestimonials from "@/components/Pages/Results/ClientTestimonials/ClientTestimonials";
import StartYourJourney from "@/components/Pages/Results/StartYourJourney/StartYourJourney";

export default function ResultsPage() {
  return (
    <div>
      <ResultsHero />
      <CaseStudies />
      <ClientTestimonials />
      <StartYourJourney />
    </div>
  );
}
