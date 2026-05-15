import AboutHero from "@/components/Pages/About/AboutHero/AboutHero";
import Results from "@/components/Pages/Home/Results/Results";
import OurStory from "@/components/Pages/About/OurStory/OurStory";
import OurValues from "@/components/Pages/About/OurValues/OurValues";
import OurMission from "@/components/Pages/About/OurMission/OurMission";
import WhyChooseUs from "@/components/Pages/About/WhyChooseUs/WhyChooseUs";

export default function AboutPage() {
  return (
    <div>
      <AboutHero />
      <div className="pt-10">
        <Results />
      </div>
      <OurStory />
      <OurMission />
      <OurValues />
      <WhyChooseUs />
    </div>
  );
}
